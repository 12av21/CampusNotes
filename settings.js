import { db, auth } from './firebase-config.js';
import { doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

const profileForm = document.getElementById('edit-profile-form');
const nameInput = document.getElementById('profile-name-input');
const bioInput = document.getElementById('profile-bio-input');
const courseInput = document.getElementById('profile-course-input');
const saveBtn = document.getElementById('save-profile-btn');

auth.onAuthStateChanged(async (user) => {
    if (user) {
        try {
            // Load existing data
            const userDocRef = doc(db, "users", user.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists()) {
                const data = userDoc.data();
                nameInput.value = data.name || user.displayName || "";
                bioInput.value = data.bio || "";
                courseInput.value = data.course || "";
            }
        } catch (error) {
            console.error("Error loading profile: ", error);
        }
    } else {
        window.location.href = 'index.html';
    }
});

if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = auth.currentUser;
        if (!user) return;

        saveBtn.textContent = 'Saving...';
        saveBtn.disabled = true;

        try {
            const userDocRef = doc(db, "users", user.uid);
            await updateDoc(userDocRef, {
                name: nameInput.value,
                bio: bioInput.value,
                course: courseInput.value
            });
            alert('Profile updated successfully!');
            window.location.href = 'profile.html';
        } catch (error) {
            console.error("Error updating profile: ", error);
            alert('Failed to update profile.');
            saveBtn.textContent = 'Save Changes';
            saveBtn.disabled = false;
        }
    });
}