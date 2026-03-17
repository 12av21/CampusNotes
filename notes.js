import { db, storage, auth } from './firebase-config.js';
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-storage.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

const uploadForm = document.getElementById('upload-note-form');
const submitBtn = document.getElementById('submit-btn');

if (uploadForm) {
    uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const user = auth.currentUser;
        if (!user) {
            alert("You must be logged in to upload notes!");
            window.location.href = 'index.html';
            return;
        }

        const title = document.getElementById('note-title').value;
        const description = document.getElementById('note-description').value;
        const course = document.getElementById('note-course').value;
        const subject = document.getElementById('note-subject').value;
        const file = document.getElementById('note-file').files[0];

        if (!file) {
            return alert("Please select a file to upload.");
        }

        try {
            submitBtn.textContent = 'Uploading... Please wait.';
            submitBtn.disabled = true;

            // 1. Upload to Firebase Storage
            const fileType = file.type.startsWith('image/') ? 'notes_images' : 'notes_pdf';
            const storageRef = ref(storage, `${fileType}/${user.uid}/${Date.now()}_${file.name}`);
            const uploadTask = await uploadBytes(storageRef, file);
            const downloadURL = await getDownloadURL(uploadTask.ref);

            // 2. Save metadata to Firestore
            await addDoc(collection(db, "notes"), {
                title, description, course, subject,
                fileUrl: downloadURL,
                fileType: file.type.startsWith('image/') ? 'image' : 'pdf',
                authorId: user.uid,
                authorName: user.displayName || "Anonymous Student",
                createdAt: serverTimestamp()
            });

            alert("Note uploaded successfully!");
            window.location.href = 'home.html'; // Redirect to feed to see it
        } catch (error) {
            console.error("Error uploading note: ", error);
            alert("Failed to upload note.");
            submitBtn.textContent = 'Upload Note';
            submitBtn.disabled = false;
        }
    });
}