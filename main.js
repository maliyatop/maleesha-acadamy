document.addEventListener('DOMContentLoaded', () => {
    // Shared: Video Modal Logic
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/90 opacity-0 pointer-events-none transition-opacity duration-300';
    modal.innerHTML = `
        <div class="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl scale-95 transition-transform duration-300 ring-1 ring-white/10">
            <button class="absolute top-4 right-4 text-white hover:text-cyan-400 z-50 bg-black/50 p-2 rounded-full backdrop-blur-md transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <iframe class="w-full h-full" src="" title="Video Player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('button');
    const iframe = modal.querySelector('iframe');

    window.playVideo = (url) => {
        // Convert watch URL to embed if necessary, but assuming data.js has embed URL or we handle it here
        // Simple check: if url includes 'watch', replace. For now assume embed URL in data.
        iframe.src = url + "?autoplay=1&rel=0";
        modal.classList.remove('opacity-0', 'pointer-events-none');
        modal.firstElementChild.classList.remove('scale-95');
        modal.firstElementChild.classList.add('scale-100');
    };

    const closeModal = () => {
        modal.classList.add('opacity-0', 'pointer-events-none');
        modal.firstElementChild.classList.remove('scale-100');
        modal.firstElementChild.classList.add('scale-95');
        setTimeout(() => iframe.src = '', 300);
    };

    closeBtn.onclick = closeModal;
    modal.onclick = (e) => { if (e.target === modal) closeModal(); };
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });


    // Index: Featured Videos
    const featuredContainer = document.getElementById('featured-videos');
    if (featuredContainer && window.videoData) {
        featuredContainer.innerHTML = window.videoData.slice(0, 3).map(video => renderVideoCard(video)).join('');
    }

    // Comments System (Contact Page)
    const commentForm = document.getElementById('comment-form');
    const commentsList = document.getElementById('comments-list');

    if (commentForm && commentsList) {
        const renderComments = () => {
            const comments = JSON.parse(localStorage.getItem('maleesha_comments') || '[]');
            if (comments.length === 0) {
                commentsList.innerHTML = `
                    <div class="text-center py-10 bg-white/5 rounded-xl border border-white/5 border-dashed">
                        <p class="text-gray-400 italic">No comments yet. Be the first to say hi!</p>
                    </div>`;
                return;
            }
            commentsList.innerHTML = comments.map(c => `
                <div class="bg-dark-100 p-4 rounded-xl border border-white/10 hover:border-primary/30 transition-colors">
                    <div class="flex justify-between items-start mb-2">
                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-xs uppercase shadow-lg text-white">
                                ${c.name.charAt(0)}
                            </div>
                            <div>
                                <h4 class="font-bold text-white text-sm">${c.name}</h4>
                                <span class="text-xs text-gray-500">${new Date(c.date).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                    <p class="text-gray-300 text-sm pl-11">${c.text}</p>
                </div>
            `).join('');
        };

        renderComments();

        commentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('comment-name');
            const textInput = document.getElementById('comment-text');

            if (nameInput.value && textInput.value) {
                const newComment = {
                    name: nameInput.value,
                    text: textInput.value,
                    date: new Date().toISOString()
                };

                const comments = JSON.parse(localStorage.getItem('maleesha_comments') || '[]');
                comments.unshift(newComment);
                localStorage.setItem('maleesha_comments', JSON.stringify(comments));

                nameInput.value = '';
                textInput.value = '';
                renderComments();
            }
        });
    }

    function renderVideoCard(video) {
        return `
            <div class="group relative bg-gray-900 rounded-xl overflow-hidden border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                <div class="aspect-video relative overflow-hidden">
                    <img src="${video.thumbnail}" alt="${video.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <button onclick="playVideo('${video.url}')" class="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer">
                        <div class="w-14 h-14 bg-cyan-400 rounded-full flex items-center justify-center text-black pl-1 shadow-[0_0_20px_rgba(0,240,255,0.6)] hover:scale-110 transition-transform">
                            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        </div>
                    </button>
                    <!-- Duration Badge -->
                    <div class="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">10:00</div>
                </div>
                <div class="p-5">
                    <div class="flex justify-between items-center mb-2">
                        <span class="text-[10px] font-bold text-cyan-400 uppercase tracking-wider border border-cyan-400/30 px-2 py-0.5 rounded-full">${video.category}</span>
                        <span class="text-xs text-gray-500">${video.views} views</span>
                    </div>
                    <h3 class="text-white font-bold text-lg leading-tight group-hover:text-cyan-400 transition-colors line-clamp-2">${video.title}</h3>
                </div>
            </div>
        `;
    }
});
