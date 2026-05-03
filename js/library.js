// ============================================
// LUMINA - LIBRARY & FILE MANAGEMENT
// ============================================

function getLibraryHTML() {
    const favoriteStories = STORIES.filter(s => AppState.favorites.includes(s.id));
    
    return `
        <div class="library-view">
            <header class="library-header" style="margin-bottom: 40px;">
                <h1 class="section-title">📚 Sua Biblioteca</h1>
                <div class="tab-switcher glass" style="display: flex; padding: 5px; border-radius: 100px; width: fit-content;">
                    <button class="btn-tab active" onclick="switchLibraryTab('favorites', this)">Favoritos</button>
                    <button class="btn-tab" onclick="switchLibraryTab('uploads', this)">Meus Arquivos</button>
                    <button class="btn-tab" onclick="switchLibraryTab('drafts', this)">Rascunhos</button>
                </div>
            </header>

            <div id="library-content">
                <div class="library-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 30px;">
                    ${favoriteStories.length > 0 ? favoriteStories.map(story => getStoryCardHTML(story)).join('') : '<p>Você ainda não favoritou nenhuma história.</p>'}
                </div>
            </div>
        </div>
    `;
}

function switchLibraryTab(tab, btn) {
    const content = document.getElementById('library-content');
    document.querySelectorAll('.btn-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (tab === 'favorites') {
        const favoriteStories = STORIES.filter(s => AppState.favorites.includes(s.id));
        content.innerHTML = `<div class="library-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 30px;">
            ${favoriteStories.map(story => getStoryCardHTML(story)).join('')}
        </div>`;
    }

    if (tab === 'uploads') {
        content.innerHTML = `
            <div class="upload-area glass flex-center" style="flex-direction: column; height: 300px; border-style: dashed; border-width: 2px;">
                <span style="font-size: 48px; margin-bottom: 20px;">📄</span>
                <h3>Adicionar PDF ou EPUB</h3>
                <p style="opacity: 0.6; margin-bottom: 20px;">Arraste arquivos ou clique para selecionar</p>
                <input type="file" id="file-upload" accept=".pdf,.epub" style="display: none" onchange="handleFileUpload(this)">
                <button class="btn-primary" onclick="document.getElementById('file-upload').click()">Selecionar Arquivo</button>
            </div>
            
            <div class="uploads-list" style="margin-top: 40px;">
                <h4>Arquivos Enviados</h4>
                ${AppState.uploadedFiles.length > 0 ? AppState.uploadedFiles.map(file => `
                    <div class="chapter-item">
                        <div class="ch-info">
                            <span>📄</span>
                            <span>${file.name}</span>
                        </div>
                        <button class="btn-outline">Ler Agora</button>
                    </div>
                `).join('') : '<p style="margin-top: 20px; opacity: 0.5;">Nenhum arquivo enviado ainda.</p>'}
            </div>
        `;
    }

    if (tab === 'drafts') {
        content.innerHTML = `
            <div class="drafts-list">
                ${AppState.drafts.map(draft => `
                    <div class="chapter-item" onclick="renderView('writer')">
                        <div class="ch-info">
                            <span>✏️</span>
                            <div>
                                <div class="ch-title">${draft.title}</div>
                                <div style="font-size: 12px; opacity: 0.5">Editado em ${new Date(draft.createdAt).toLocaleDateString()}</div>
                            </div>
                        </div>
                        <button class="btn-outline">Continuar</button>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

function handleFileUpload(input) {
    const file = input.files[0];
    if (!file) return;

    AppState.uploadedFiles.push({
        id: 'f' + Date.now(),
        name: file.name,
        type: file.name.split('.').pop()
    });
    
    saveState();
    alert(`Arquivo "${file.name}" adicionado à sua biblioteca!`);
    switchLibraryTab('uploads', document.querySelector('.btn-tab:nth-child(2)'));
}
