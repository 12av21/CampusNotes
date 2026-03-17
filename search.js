import { db, auth } from './firebase-config.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const searchResults = document.getElementById('search-results');

auth.onAuthStateChanged((user) => {
    if (!user) window.location.href = 'index.html';
});

searchBtn.addEventListener('click', async () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (!searchTerm) return;

    searchResults.innerHTML = '<p>Searching...</p>';

    try {
        const notesRef = collection(db, "notes");
        const querySnapshot = await getDocs(notesRef); 
        
        searchResults.innerHTML = '';
        let found = false;

        // Client-side filtering for MVP
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            const title = (data.title || '').toLowerCase();
            const subject = (data.subject || '').toLowerCase();
            const course = (data.course || '').toLowerCase();

            if (title.includes(searchTerm) || subject.includes(searchTerm) || course.includes(searchTerm)) {
                found = true;
                
                // Reusing a simplified card structure
                const card = document.createElement('div');
                card.className = 'post-card';
                card.innerHTML = `
                    <h4>${data.title}</h4>
                    <p style="margin-bottom: 10px;">${data.subject} &bull; ${data.course}</p>
                    <a href="${data.fileUrl}" target="_blank" class="btn">View Material</a>
                `;
                searchResults.appendChild(card);
            }
        });

        if (!found) searchResults.innerHTML = '<p>No study materials found matching your search.</p>';
    } catch (error) {
        console.error("Error searching:", error);
        searchResults.innerHTML = '<p>Error performing search. Please try again.</p>';
    }
});