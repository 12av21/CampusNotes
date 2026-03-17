import { db, auth } from './firebase-config.js';
import { collection, query, orderBy, limit, getDocs, doc, updateDoc } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

const feedContent = document.getElementById('feed-content');
const logoutBtn = document.getElementById('logout-btn');

// 1. Ensure user is logged in, then load feed
auth.onAuthStateChanged((user) => {
    if (user) {
        loadFeed();
    } else {
        // Redirect to login if unauthenticated
        window.location.href = 'index.html';
    }
});

// 2. Fetch Notes from Firestore
async function loadFeed() {
    if (!feedContent) return;
    
    try {
        const notesRef = collection(db, "notes");
        // Get the 15 most recent notes
        const q = query(notesRef, orderBy("createdAt", "desc"), limit(15));
        const querySnapshot = await getDocs(q);

        feedContent.innerHTML = ''; // Clear the "Loading..." text

        if (querySnapshot.empty) {
            feedContent.innerHTML = '<p>No notes have been uploaded yet. Be the first!</p>';
            return;
        }

        querySnapshot.forEach((doc) => {
            const noteData = doc.data();
            const noteElement = createNoteCard(doc.id, noteData);
            feedContent.appendChild(noteElement);
        });

    } catch (error) {
        console.error("Error loading feed:", error);
        feedContent.innerHTML = '<p>Error loading the feed. Check your connection.</p>';
    }
}

// 3. Generate HTML for a Note Card
function createNoteCard(id, data) {
    const card = document.createElement('div');
    card.className = 'post-card';
    
    // Convert Firestore Timestamp to readable date
    const dateStr = data.createdAt ? new Date(data.createdAt.toDate()).toLocaleDateString() : 'Just now';

    card.innerHTML = `
        <div class="post-header">
            <div class="post-avatar"></div>
            <div class="post-meta">
                <h4>${data.authorName || 'Anonymous User'}</h4>
                <span>${dateStr} &bull; ${data.course || 'General'} &bull; ${data.subject || ''}</span>
            </div>
        </div>
        <div class="post-content">
            <h3>${data.title}</h3>
            <p style="margin-bottom: 15px;">${data.description}</p>
            <a href="${data.fileUrl}" target="_blank" class="btn" style="text-decoration:none; display:inline-block; font-size:14px;">
                Download ${data.fileType === 'pdf' ? 'PDF' : 'Note'}
            </a>
            <hr style="border: 0; border-top: 1px solid var(--border-color); margin: 15px 0 10px;">
            <div class="post-actions" style="display: flex; gap: 15px;">
                <button class="btn like-btn" data-id="${id}" style="background-color: #f0f2f5; color: var(--text-color); padding: 8px 12px;">
                    👍 <span class="like-count">${data.likesCount || 0}</span>
                </button>
            </div>
        </div>
    `;

    // Handle Like Button Click
    const likeBtn = card.querySelector('.like-btn');
    likeBtn.addEventListener('click', async () => {
        const noteRef = doc(db, "notes", id);
        try {
            // Increment like count
            let currentLikes = data.likesCount || 0;
            currentLikes++;
            
            await updateDoc(noteRef, { likesCount: currentLikes });
            
            // Update UI
            data.likesCount = currentLikes;
            likeBtn.querySelector('.like-count').textContent = currentLikes;
            likeBtn.style.color = 'var(--primary-color)';
            likeBtn.disabled = true; // Prevent spam clicking for MVP
        } catch (error) {
            console.error("Error liking note:", error);
        }
    });

    return card;
}

// 4. Handle Logout
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        auth.signOut().then(() => {
            window.location.href = 'index.html';
        }).catch(err => console.error("Logout error", err));
    });
}