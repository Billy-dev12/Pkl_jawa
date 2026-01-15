
// --- UI Logic for Responsiveness (Presentation Only) ---
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    if (sidebar.classList.contains('-translate-x-full')) {
        sidebar.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
    } else {
        sidebar.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
    }
}

function closeSidebarOnMobile() {
    if (window.innerWidth < 768) {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        sidebar.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
    }
}
// -------------------------------------------------------

// --- Original User Logic (Enhanced) ---

// Global state to track current endpoint
let currentEndpoint = '';
let currentTitle = '';

// Load saved Base URL on startup
document.addEventListener('DOMContentLoaded', () => {
    const savedUrl = localStorage.getItem('api_base_url');
    if (savedUrl) {
        document.getElementById('api-base-url').value = savedUrl;
    }

    // Add Enter key listener to Base URL input
    const baseUrlInput = document.getElementById('api-base-url');
    if (baseUrlInput) {
        baseUrlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                if (currentEndpoint) {
                    fetchApi(currentEndpoint, currentTitle);
                } else {
                    // Default to a common endpoint if none selected
                    fetchApi('/api/profiles?type=profil', 'Profil Sekolah');
                }
            }
        });
    }
});

function fetchApi(endpoint, title) {
    // Track current endpoint and title for Enter key re-fetch
    currentEndpoint = endpoint;
    currentTitle = title;

    // Get Base URL from input
    const baseUrlInput = document.getElementById('api-base-url');
    let baseUrl = baseUrlInput.value.replace(/\/$/, ''); // Remove trailing slash if present

    // Save to localStorage
    localStorage.setItem('api_base_url', baseUrl);
    // Update UI
    document.getElementById('page-title').innerText = title;
    document.getElementById('endpoint-url').innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span> ${baseUrl}${endpoint}`;

    // Clear previous previews
    document.getElementById('image-preview').innerHTML = '';
    document.getElementById('content-preview').innerHTML = '';

    document.getElementById('json-response').innerText = '// Loading...';

    // Fetch Data
    fetch(`${baseUrl}${endpoint}`)
        .then(response => response.json())
        .then(data => {
            const jsonString = JSON.stringify(data, null, 4);
            document.getElementById('json-response').innerText = jsonString;
            hljs.highlightElement(document.getElementById('json-response'));

            // Render Visual Previews
            renderImages(data);
            renderContentPreview(data);
        })
        .catch(error => {
            document.getElementById('json-response').innerText = '// Error fetching data: ' + error;
            console.error(error);
        });
}

function renderImages(data) {
    const container = document.getElementById('image-preview');
    const images = [];
    const seenUrls = new Set();

    // Helper to find images recursively
    function findImages(obj) {
        if (!obj) return;

        if (Array.isArray(obj)) {
            obj.forEach(item => findImages(item));
        } else if (typeof obj === 'object') {
            for (const key in obj) {
                const value = obj[key];

                if (key === 'media' && Array.isArray(value)) {
                    value.forEach(m => {
                        if (m.url && !seenUrls.has(m.url)) {
                            images.push({ url: m.url, title: m.title || 'Media Image' });
                            seenUrls.add(m.url);
                        }
                    });
                } else if (typeof value === 'string') {
                    const isUrl = value.startsWith('http');
                    const isImagePath = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(value);

                    if ((isUrl || isImagePath) && !seenUrls.has(value)) {
                        let finalUrl = value;
                        if (!isUrl && isImagePath) {
                            const baseUrl = document.getElementById('api-base-url').value.replace(/\/$/, '');
                            finalUrl = `${baseUrl}/storage/${value.replace(/^storage\//, '')}`;
                        }

                        if (!seenUrls.has(finalUrl)) {
                            images.push({ url: finalUrl, title: key });
                            seenUrls.add(finalUrl);
                        }
                    }
                } else if (typeof value === 'object') {
                    findImages(value);
                }
            }
        }
    }

    findImages(data);

    if (images.length > 0) {
        images.forEach(imgData => {
            const imgWrapper = document.createElement('div');
            imgWrapper.className = 'relative group rounded-lg overflow-hidden border border-gray-800 bg-gray-900 shadow-lg fade-in';

            const img = document.createElement('img');
            img.src = imgData.url;
            img.alt = imgData.title;
            img.className = 'w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105';
            img.onerror = () => imgWrapper.remove();

            const overlay = document.createElement('div');
            overlay.className = 'absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center';
            overlay.innerHTML = `
                        <span class="text-white text-xs font-bold mb-2 truncate w-full">${imgData.title}</span>
                        <a href="${imgData.url}" target="_blank" class="text-white text-xs font-medium bg-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-500 transition-colors">View Full</a>
                    `;

            imgWrapper.appendChild(img);
            imgWrapper.appendChild(overlay);
            container.appendChild(imgWrapper);
        });

        const title = document.createElement('h4');
        title.className = 'col-span-full text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2';
        title.innerHTML = `<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> Detected Images (${images.length})`;
        container.prepend(title);
    }
}

function renderContentPreview(data) {
    const container = document.getElementById('content-preview');
    const items = Array.isArray(data) ? data : [data];

    let hasContent = false;

    items.forEach(item => {
        const title = item.title || item.name || item.heading || null;
        const content = item.content || item.description || item.body || item.excerpt || null;
        const date = item.created_at || item.date || null;

        if (title || content || (item.extras && typeof item.extras === 'object' && Object.keys(item.extras).length > 0)) {
            hasContent = true;
            const card = document.createElement('div');
            card.className = 'bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-indigo-500/50 transition-all duration-300 group fade-in';

            let html = '';
            if (title) html += `<h3 class="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">${title}</h3>`;
            if (date) html += `<div class="text-xs text-gray-500 mb-4 flex items-center gap-2"><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> ${new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</div>`;

            if (content) {
                // Render HTML content properly
                html += `<div class="text-sm text-gray-400 leading-relaxed mb-4">${content}</div>`;
            }

            // Render Extras if they exist
            if (item.extras && typeof item.extras === 'object' && Object.keys(item.extras).length > 0) {
                html += `<div class="mt-4 pt-4 border-t border-gray-800/50">
                    <h4 class="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-3">Additional Info</h4>
                    <div class="grid grid-cols-1 gap-2">`;

                for (const [key, value] of Object.entries(item.extras)) {
                    if (value) {
                        html += `
                            <div class="flex items-start gap-2 bg-gray-950/50 p-2 rounded-lg border border-gray-800/30">
                                <span class="text-[10px] font-semibold text-gray-500 uppercase min-w-[80px] mt-0.5">${key.replace(/_/g, ' ')}:</span>
                                <span class="text-xs text-gray-300">${value}</span>
                            </div>`;
                    }
                }
                html += `</div></div>`;
            }

            card.innerHTML = html;
            container.appendChild(card);
        }
    });

    if (hasContent) {
        const title = document.createElement('h4');
        title.className = 'col-span-full text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2';
        title.innerHTML = `<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z"></path><path d="M14 3v5h5"></path><path d="M16 13H8"></path><path d="M16 17H8"></path><path d="M10 9H8"></path></svg> Content Preview`;
        container.prepend(title);
    }
}

function copyResponse() {
    const code = document.getElementById('json-response').innerText;
    navigator.clipboard.writeText(code);
    alert('JSON copied to clipboard!');
}

// Initialize highlight.js
hljs.highlightAll();