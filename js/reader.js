// ============================================
// LUMINA - IMMERSIVE READER ENGINE
// ============================================

function openReader(storyId, chapterIndex = 0) {
    const story = STORIES.find(s => s.id === storyId);
    const chapter = story.chapterList[chapterIndex];
    
    if (!chapter) return;

    const container = document.getElementById('view-container');
    document.body.classList.add('reading-mode');

    container.innerHTML = `
        <div id="reader-root" class="reader-container theme-${AppState.readerSettings.theme} mode-${AppState.readerSettings.mode}">
            <header class="reader-header">
                <button class="btn-icon" onclick="renderView('story', {id: '${storyId}'})">←</button>
                <div class="reader-title-info">
                    <span class="reader-st-title">${story.title}</span>
                    <span class="reader-ch-title">Cap. ${chapterIndex + 1}: ${chapter.title}</span>
                </div>
                <div class="reader-actions">
                    <button class="btn-icon" onclick="toggleReaderSettings()">Aa</button>
                </div>
            </header>

            <div id="reader-settings-menu" class="glass hidden">
                <div class="settings-group">
                    <h4>Tema</h4>
                    <div class="theme-options">
                        <div class="theme-dot dot-dark ${AppState.readerSettings.theme === 'dark' ? 'active' : ''}" onclick="updateReaderSetting('theme', 'dark')"></div>
                        <div class="theme-dot dot-sepia ${AppState.readerSettings.theme === 'sepia' ? 'active' : ''}" onclick="updateReaderSetting('theme', 'sepia')"></div>
                        <div class="theme-dot dot-paper ${AppState.readerSettings.theme === 'paper' ? 'active' : ''}" onclick="updateReaderSetting('theme', 'paper')"></div>
                    </div>
                </div>

                <div class="settings-group">
                    <h4>Tamanho da Fonte</h4>
                    <div class="font-size-ctrl">
                        <button class="size-btn" onclick="updateReaderSetting('fontSize', AppState.readerSettings.fontSize - 2)">A-</button>
                        <span id="font-size-val">${AppState.readerSettings.fontSize}px</span>
                        <button class="size-btn" onclick="updateReaderSetting('fontSize', AppState.readerSettings.fontSize + 2)">A+</button>
                    </div>
                </div>

                <div class="settings-group">
                    <h4>Modo de Leitura</h4>
                    <button class="btn-outline ${AppState.readerSettings.mode === 'scroll' ? 'active' : ''}" style="width: 100%" onclick="updateReaderSetting('mode', 'scroll')">Rolagem Contínua</button>
                    <button class="btn-outline ${AppState.readerSettings.mode === 'page' ? 'active' : ''}" style="width: 100%; margin-top: 10px;" onclick="updateReaderSetting('mode', 'page')">Paginação (Beta)</button>
                </div>
            </div>

            <div class="reader-body" onscroll="updateReadingProgress(this)">
                <article class="reader-content" style="font-size: ${AppState.readerSettings.fontSize}px">
                    ${chapter.content}
                </article>
                
                <div class="chapter-navigation flex-center" style="margin-top: 50px; padding: 40px; gap: 20px;">
                    ${chapterIndex > 0 ? `<button class="btn-outline" onclick="openReader('${storyId}', ${chapterIndex - 1})">Capítulo Anterior</button>` : ''}
                    ${chapterIndex < story.chapterList.length - 1 ? `<button class="btn-primary" onclick="openReader('${storyId}', ${chapterIndex + 1})">Próximo Capítulo</button>` : `<button class="btn-primary" onclick="renderView('story', {id: '${storyId}'})">Fim da História</button>`}
                </div>
            </div>

            <footer class="reader-footer">
                <span id="progress-percent">0% lido</span>
                <div class="progress-container">
                    <div id="reader-progress-fill" class="progress-fill" style="width: 0%"></div>
                </div>
                <span>Capítulo ${chapterIndex + 1} de ${story.chapterList.length}</span>
            </footer>
        </div>
    `;

    // Reset scroll if needed
    setTimeout(() => {
        const body = document.querySelector('.reader-body');
        if (body) body.scrollTop = 0;
    }, 10);
}

function toggleReaderSettings() {
    const menu = document.getElementById('reader-settings-menu');
    menu.classList.toggle('hidden');
}

function updateReaderSetting(key, value) {
    AppState.readerSettings[key] = value;
    saveState();

    const root = document.getElementById('reader-root');
    const content = document.querySelector('.reader-content');

    if (key === 'theme') {
        root.className = `reader-container theme-${value} mode-${AppState.readerSettings.mode}`;
        document.querySelectorAll('.theme-dot').forEach(d => d.classList.remove('active'));
        document.querySelector(`.dot-${value}`).classList.add('active');
    }

    if (key === 'fontSize') {
        if (value < 12 || value > 36) return;
        content.style.fontSize = `${value}px`;
        document.getElementById('font-size-val').innerText = `${value}px`;
    }

    if (key === 'mode') {
        root.classList.toggle('mode-scroll', value === 'scroll');
        root.classList.toggle('mode-page', value === 'page');
    }
}

function updateReadingProgress(el) {
    const percent = Math.round((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
    const safePercent = isNaN(percent) ? 0 : percent;
    
    document.getElementById('progress-percent').innerText = `${safePercent}% lido`;
    document.getElementById('reader-progress-fill').style.width = `${safePercent}%`;
}

// Hook into the global app logic
// We'll replace the placeholder in app.js via multi_replace
