// ============================================
// LUMINA - CORE APP LOGIC (APP.JS)
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadState();
    setupNavigation();
    renderView('home'); // Tela inicial por padrão
}

// --- Navigation Logic ---

function setupNavigation() {
    // Logo / Home
    document.getElementById('logo-btn').addEventListener('click', () => renderView('home'));
    
    // Botões de Navegação Mobile
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const view = e.currentTarget.dataset.view;
            
            // UI Update
            navItems.forEach(i => i.classList.remove('active'));
            e.currentTarget.classList.add('active');
            
            renderView(view);
        });
    });

    // Botão Escrever
    document.getElementById('write-btn').addEventListener('click', () => renderView('writer'));
}

// --- View Router ---

function renderView(viewName, params = {}) {
    const container = document.getElementById('view-container');
    AppState.currentView = viewName;
    
    // Mostrar Loader
    container.innerHTML = '<div class="flex-center" style="height: 50vh"><div class="spinner"></div></div>';

    setTimeout(() => {
        switch(viewName) {
            case 'home':
                container.innerHTML = getHomeHTML();
                break;
            case 'library':
                container.innerHTML = getLibraryHTML();
                break;
            case 'writer':
                container.innerHTML = getWriterHTML();
                break;
            case 'story':
                container.innerHTML = getStoryDetailsHTML(params.id);
                break;
            case 'reader':
                openReader(params.id, params.chapterIndex);
                return; 
            default:
                container.innerHTML = `<h1>Tela ${viewName} em construção</h1>`;
        }
        document.body.classList.remove('reading-mode');
    }, 300);
}

// --- View Builders (HTML Generators) ---

function getHomeHTML() {
    const trending = STORIES.sort((a, b) => b.hypeScore - a.hypeScore).slice(0, 5);
    const forYou = STORIES.slice().reverse(); // Mock recommendations

    return `
        <div class="view-home">
            <header class="hero-home">
                <h1 class="section-title">✨ Descobrir <span>/ O que ler hoje?</span></h1>
            </header>

            <section class="home-section">
                <h2 class="section-subtitle">🔥 No Hype</h2>
                <div class="horizontal-scroll">
                    ${trending.map(story => getStoryCardHTML(story)).join('')}
                </div>
            </section>

            <section class="home-section" style="margin-top: 50px;">
                <h2 class="section-subtitle">🌟 Sugestões da Lumina AI</h2>
                <div class="horizontal-scroll">
                    ${forYou.map(story => getStoryCardHTML(story)).join('')}
                </div>
            </section>

            <section class="home-section" style="margin-top: 50px;">
                <h2 class="section-subtitle">📚 Categorias Populares</h2>
                <div class="tag-cloud">
                    ${TAGS.slice(0, 10).map(tag => `<span class="tag-pill">${tag}</span>`).join('')}
                </div>
            </section>
        </div>
    `;
}

function getStoryCardHTML(story) {
    return `
        <div class="story-card" onclick="renderView('story', {id: '${story.id}'})">
            <div class="card-cover">
                ${story.cover}
                <span class="card-badge">${story.hypeScore}% Hype</span>
            </div>
            <div class="card-content">
                <h3 class="card-title">${story.title}</h3>
                <div class="card-author">
                    <span>${story.author.avatar}</span>
                    <span>${story.author.name}</span>
                </div>
                <div class="card-stats">
                    <div class="stat-item">👁️ ${formatNumber(story.views)}</div>
                    <div class="stat-item">❤️ ${formatNumber(story.likes)}</div>
                    <div class="stat-item">📄 ${story.chapters} cap</div>
                </div>
            </div>
        </div>
    `;
}

function getStoryDetailsHTML(id) {
    const story = STORIES.find(s => s.id === id);
    if (!story) return `<h1>História não encontrada</h1>`;

    return `
        <div class="story-details-view">
            <div class="story-header-bg glass" style="background: linear-gradient(to bottom, rgba(157, 78, 221, 0.2), var(--bg-dark))">
                <div class="story-hero-content">
                    <div class="story-large-cover">${story.cover}</div>
                    <div class="story-info">
                        <h1 class="story-full-title">${story.title}</h1>
                        <div class="author-row">
                            <span class="author-avatar">${story.author.avatar}</span>
                            <span class="author-name">${story.author.name} • 1.2k seguidores</span>
                            <button class="btn-outline">Seguir</button>
                        </div>
                        <div class="story-tags">
                            ${story.tags.map(t => `<span class="tag-mini">#${t}</span>`).join('')}
                        </div>
                        <div class="story-actions">
                            <button class="btn-primary" onclick="renderView('reader', {id: '${story.id}', chapterIndex: 0})">Começar a Ler</button>
                            <button class="btn-icon">❤️</button>
                            <button class="btn-icon">➕</button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="story-body">
                <div class="story-main-col">
                    <div class="synopsis-box">
                        <h3>Sinopse</h3>
                        <p>${story.synopsis}</p>
                    </div>

                    <div class="chapter-list">
                        <h3>Capítulos (${story.chapters})</h3>
                        ${story.chapterList.map((ch, idx) => `
                            <div class="chapter-item" onclick="renderView('reader', {id: '${story.id}', chapterIndex: ${idx}})">
                                <div class="ch-info">
                                    <span class="ch-num">${idx + 1}</span>
                                    <span class="ch-title">${ch.title}</span>
                                </div>
                                <span class="ch-stats">💬 ${ch.comments}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="story-sidebar">
                    <div class="hype-meter glass">
                        <h4>Hype Real-time</h4>
                        <div class="meter-bar"><div class="meter-fill" style="width: ${story.hypeScore}%"></div></div>
                        <p>#4 nos mais lidos da semana</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// --- Utils ---

function formatNumber(num) {
    if (num >= 1000) return (num/1000).toFixed(1) + 'k';
    return num;
}

// As funções getLibraryHTML, getWriterHTML, etc., estão agora em seus respectivos arquivos JS.
