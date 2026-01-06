const postForm = document.getElementById('postForm');
const postsList = document.getElementById('postsList');
const API_URL = '/api/posts';

// Fetch and display posts
async function loadPosts() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const posts = await response.json();

        postsList.innerHTML = '';
        if (posts.length === 0) {
            postsList.innerHTML = '<p style="text-align:center">No posts yet. Be the first!</p>';
            return;
        }

        posts.forEach(post => {
            const date = new Date(post.created_at).toLocaleString();
            const postEl = document.createElement('div');
            postEl.className = 'post';
            postEl.innerHTML = `
                <h3>${escapeHtml(post.title)}</h3>
                <small>${date}</small>
                <div class="content">${escapeHtml(post.content).replace(/\n/g, '<br>')}</div>
            `;
            postsList.appendChild(postEl);
        });
    } catch (error) {
        console.error('Error loading posts:', error);
        postsList.innerHTML = `<p style="text-align:center; color:red">Error loading posts: ${error.message}. Is the server/DB running?</p>`;
    }
}

// Handle form submission
postForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = postForm.querySelector('button');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = 'Publishing...';
    submitBtn.disabled = true;

    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, content })
        });

        if (response.ok) {
            postForm.reset();
            await loadPosts();
        } else {
            const data = await response.json();
            alert('Failed to create post: ' + (data.message || 'Unknown error'));
        }
    } catch (error) {
        console.error('Error creating post:', error);
        alert('Error creating post');
    } finally {
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
    }
});

// Utility to prevent XSS
function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Initial load
loadPosts();
