// ============================================
// LUMINA - CREATIVE SUITE (WRITER) LOGIC
// ============================================

function getWriterHTML() {
    return `
        <div class="writer-container">
            <header class="writer-header">
                <div>
                    <h1 class="section-title">✏️ Estúdio de Criação</h1>
                    <p style="opacity: 0.6">Rascunho salvo às <span id="save-time">agora</span></p>
                </div>
                <div class="writer-actions">
                    <button class="btn-outline" onclick="saveDraft()">Salvar Rascunho</button>
                    <button class="btn-primary" onclick="publishChapter()">Publicar</button>
                </div>
            </header>

            <div class="editor-surface">
                <input type="text" id="editor-title" class="editor-title-input" placeholder="Título do Capítulo...">
                <textarea id="editor-body" class="editor-textarea" placeholder="Era uma vez..."></textarea>
            </div>

            <div class="writer-toolbar glass">
                <button class="btn-icon" title="Negrito"><b>B</b></button>
                <button class="btn-icon" title="Itálico"><i>I</i></button>
                <button class="btn-icon" title="Link">🔗</button>
                <div style="width: 1px; background: var(--glass-border); margin: 0 10px;"></div>
                <button class="btn-icon" onclick="toggleAIHelp()">🤖</button>
            </div>

            <div id="ai-help" class="ai-assistant-bubble glass hidden">
                <div class="ai-bubble-header">✨ Lumina AI Writer</div>
                <p class="ai-suggest">"Que tal descrever como a luz do luar reflete nos olhos do personagem para aumentar o mistério da cena?"</p>
                <button class="btn-outline" style="width: 100%; margin-top: 15px; font-size: 11px;">Gerar sugestões de plot</button>
            </div>
        </div>
    `;
}

function toggleAIHelp() {
    const bubble = document.getElementById('ai-help');
    bubble.classList.toggle('hidden');
}

function saveDraft() {
    const title = document.getElementById('editor-title').value;
    const body = document.getElementById('editor-body').value;
    
    if (!title && !body) return;

    AppState.drafts.push({
        id: 'd' + Date.now(),
        title: title || 'Sem título',
        content: body,
        createdAt: new Date().toISOString()
    });
    
    saveState();
    alert('Rascunho salvo com sucesso!');
}

function publishChapter() {
    const title = document.getElementById('editor-title').value;
    if (!title) return alert('Dê um título ao seu capítulo antes de publicar!');
    
    alert('Parabéns! Seu capítulo foi publicado e agora faz parte da comunidade Lumina. ✨');
    renderView('home');
}
