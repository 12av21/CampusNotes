import { db, auth } from './firebase-config.js';
import { doc, getDoc, collection, query, where, getDocs, orderBy } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

const profileName = document.getElementById('profile-name');
const profileEmail = document.getElementById('profile-email');
const userNotesFeed = document.getElementById('user-notes-feed');

auth.onAuthStateChanged((user) => {
    if (user) {
        loadUserProfile(user);
        loadUserNotes(user.uid);
    } else {
        window.location.href = 'index.html';
    }
});

async function loadUserProfile(user) {
    try {
        const userDocRef = doc(db, "users", user.uid);
        const userDoc = await getDoc(userDocRef);
        
        if (userDoc.exists()) {
            const userData = userDoc.data();
            profileName.textContent = userData.name || user.displayName || "Anonymous Student";
            profileEmail.textContent = userData.email || user.email;
            document.getElementById('followers-count').textContent = userData.followersCount || 0;
            document.getElementById('following-count').textContent = userData.followingCount || 0;
        } else {
            profileName.textContent = user.displayName || "Anonymous Student";
            profileEmail.textContent = user.email;
        }
    } catch (error) {
        console.error("Error fetching profile:", error);
    }
}

async function loadUserNotes(userId) {
    try {
        const notesRef = collection(db, "notes");
        const q = query(notesRef, where("authorId", "==", userId));
        const querySnapshot = await getDocs(q);
        
        userNotesFeed.innerHTML = '';
        
        if (querySnapshot.empty) {
            userNotesFeed.innerHTML = '<p>You haven\'t uploaded any notes yet.</p>';
            return;
        }
        
        // We can reuse the UI structure from main.js for simplicity
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            userNotesFeed.innerHTML += `<div class="post-card"><h4>${data.title}</h4><p>${data.description}</p><a href="${data.fileUrl}" target="_blank" class="btn">View Note</a></div>`;
        });
    } catch (error) {
        console.error("Error loading user notes:", error);
    }
}