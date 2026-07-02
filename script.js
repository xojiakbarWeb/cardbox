
// 1. GLOBAL O'ZGARUVCHILAR
const API = "https://jsonplaceholder.typicode.com";
const contentArea = document.getElementById('content-area');
const breadcrumb = document.getElementById('breadcrumb');
const loader = document.getElementById('loader');
const searchInput = document.getElementById('search-input');
const darkModeBtn = document.getElementById('dark-mode-btn');

// 2. BLOG HOME
async function loadHome() {
    loader.classList.remove('hidden');
    breadcrumb.innerHTML = "Home > Blog";
    const res = await fetch(`${API}/posts?_limit=10`);
    const posts = await res.json();
    contentArea.innerHTML = posts.map(post => `
        <div class="bg-white p-6 rounded-xl border shadow-sm">
            <h2 class="font-bold text-lg mb-2">${post.title}</h2>
            <p class="text-sm text-gray-600 mb-4">${post.body.substring(0, 80)}...</p>
            <button onclick="viewPost(${post.id})" class="text-blue-600 font-bold">Batafsil ➔</button>
        </div>
    `).join('');
    
    loader.classList.add('hidden');
}
// 3. POST DETALLARI
async function viewPost(id) {
    loader.classList.remove('hidden');
    
    const [postRes, commentRes] = await Promise.all([
        fetch(`${API}/posts/${id}`),
        fetch(`${API}/comments?postId=${id}`)
    ]);
    
    const post = await postRes.json();
    const comments = await commentRes.json();
    
    breadcrumb.innerHTML = `Home > Blog > <span class="text-blue-600 font-bold">Post #${id}</span>`;
    
    contentArea.innerHTML = `
        <div class="col-span-2 bg-white p-8 rounded-xl border">
            <button onclick="loadHome()" class="text-blue-500 mb-4 underline">⬅️ Orqaga</button>
            <h1 class="text-3xl font-bold mb-4">${post.title}</h1>
            <p class="text-lg text-gray-700">${post.body}</p>
            <div class="mt-8 border-t pt-6">
                <h3 class="font-bold">Commentlar (${comments.length})</h3>
                ${comments.map(c => `<div class="bg-gray-50 p-4 rounded mt-3 text-sm border">${c.body}</div>`).join('')}
            </div>
        </div>
    `;
    loader.classList.add('hidden');
}

// 4. SIDEBAR
async function loadSidebar() {
    const users = await (await fetch(`${API}/users`)).json();
    document.getElementById('authors-list').innerHTML = users.map(u => 
        `<li class="mb-2">👤 ${u.name}</li>`).join('');
    
    const posts = await (await fetch(`${API}/posts?_limit=5`)).json();
    document.getElementById('recent-posts').innerHTML = posts.map(p => 
        `<li class="text-xs mb-2 truncate cursor-pointer hover:text-blue-600" onclick="viewPost(${p.id})">📄 ${p.title}</li>`).join('');
}
// 5. DARK MODE
darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("bg-slate-900");
    document.body.classList.toggle("text-white");

    document.querySelectorAll('.bg-white').forEach(el => {
        el.classList.toggle("bg-slate-800");
        el.classList.toggle("border-slate-700");
        el.classList.toggle("text-white");
    });

    darkModeBtn.innerText = document.body.classList.contains("bg-slate-900") ? "☀️ Kun" : "🌙 Tun";
});
loadHome();
loadSidebar();