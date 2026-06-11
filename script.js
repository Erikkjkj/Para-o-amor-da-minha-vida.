/* ========================================
   NOSSO LIVRO DE AVENTURAS - EMANUELLY
   Script Principal - Lógica do Livro
   ======================================== */

// ========================================
// CONFIGURAÇÕES INICIAIS
// ========================================

let currentPage = 0;
const totalPages = 21; // 0 (capa) + 10 (memórias) + 6 (presentes) + 3 (futuro) + 1 (final)
let isBookOpen = false;
let audioPlayer = document.getElementById('audio-player');
let currentTrack = 'Married Life.mp3';

// Páginas especiais
const COVER_PAGE = 0;
const MEMORIES_START = 1;
const MEMORIES_END = 10;
const PRESENTS_START = 11;
const PRESENTS_END = 16;
const FUTURE_START = 17;
const FUTURE_END = 19;
const FINAL_PAGE = 20;

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeBook();
    setupEventListeners();
    updatePageDisplay();
});

function initializeBook() {
    // Mostrar apenas a capa inicialmente
    showPage(COVER_PAGE);
    updatePageDisplay();
    updateNavigationButtons();
}

function setupEventListeners() {
    // Navegação por teclado
    document.addEventListener('keydown', function(event) {
        if (!isBookOpen) return;
        
        if (event.key === 'ArrowRight' || event.key === ' ') {
            nextPage();
            event.preventDefault();
        } else if (event.key === 'ArrowLeft') {
            previousPage();
            event.preventDefault();
        }
    });

    // Navegação por swipe/toque
    let touchStartX = 0;
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, false);

    document.addEventListener('touchend', function(e) {
        if (!isBookOpen) return;
        
        let touchEndX = e.changedTouches[0].screenX;
        let diff = touchStartX - touchEndX;
        
        if (diff > 50) {
            nextPage();
        } else if (diff < -50) {
            previousPage();
        }
    }, false);

    // Clique nas laterais da tela
    document.addEventListener('click', function(e) {
        if (!isBookOpen) return;
        
        const bookContainer = document.querySelector('.book-container');
        const rect = bookContainer.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;
        
        // Se clicar na lateral direita (últimos 20% da largura)
        if (clickX > rect.width * 0.8 && clickY > 100 && clickY < rect.height - 100) {
            nextPage();
        }
        // Se clicar na lateral esquerda (primeiros 20% da largura)
        else if (clickX < rect.width * 0.2 && clickY > 100 && clickY < rect.height - 100) {
            previousPage();
        }
    });
}

// ========================================
// CONTROLE DE PÁGINAS
// ========================================

function openBook() {
    if (isBookOpen) return;
    
    isBookOpen = true;
    currentPage = 1;
    
    // Iniciar música
    playMusic('Married Life.mp3');
    
    // Mostrar primeira página com animação
    showPage(currentPage);
    updatePageDisplay();
    updateNavigationButtons();
}

function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        showPage(currentPage);
        updatePageDisplay();
        updateNavigationButtons();
        checkMusicTransition();
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
        updatePageDisplay();
        updateNavigationButtons();
        checkMusicTransition();
    }
}

function showPage(pageNumber) {
    // Remover classe 'active' de todas as páginas
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => {
        page.classList.remove('active', 'prev');
    });
    
    // Adicionar classe 'active' à página atual
    const currentPageElement = document.getElementById(`page-${pageNumber}`);
    if (currentPageElement) {
        currentPageElement.classList.add('active');
    }
}

function updatePageDisplay() {
    document.getElementById('current-page').textContent = currentPage;
    document.getElementById('total-pages').textContent = totalPages;
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    // Desabilitar botão anterior se estiver na primeira página
    prevBtn.disabled = currentPage <= 1;
    
    // Desabilitar botão próximo se estiver na última página
    nextBtn.disabled = currentPage >= totalPages;
}

// ========================================
// CONTROLE DE ÁUDIO
// ========================================

function playMusic(trackName) {
    if (!audioPlayer) return;
    
    audioPlayer.src = trackName;
    audioPlayer.volume = 0.5;
    audioPlayer.play().catch(error => {
        console.log('Erro ao reproduzir áudio:', error);
    });
    
    currentTrack = trackName;
}

function checkMusicTransition() {
    // Trocar música ao entrar na seção "Nosso Futuro"
    if (currentPage >= FUTURE_START && currentTrack === 'Married Life.mp3') {
        // Fazer transição suave para a nova música
        fadeOutMusic(() => {
            playMusic('IVY.mp3');
        });
    }
    
    // Voltar à música original se sair da seção "Nosso Futuro"
    if (currentPage < FUTURE_START && currentTrack === 'IVY.mp3') {
        fadeOutMusic(() => {
            playMusic('Married Life.mp3');
        });
    }
}

function fadeOutMusic(callback) {
    const initialVolume = audioPlayer.volume;
    const fadeOutDuration = 1000; // 1 segundo
    const fadeOutSteps = 50;
    const stepDuration = fadeOutDuration / fadeOutSteps;
    const volumeDecrement = initialVolume / fadeOutSteps;
    
    let step = 0;
    
    const fadeInterval = setInterval(() => {
        step++;
        audioPlayer.volume = Math.max(0, initialVolume - (volumeDecrement * step));
        
        if (step >= fadeOutSteps) {
            clearInterval(fadeInterval);
            audioPlayer.pause();
            audioPlayer.volume = initialVolume;
            
            if (callback) {
                callback();
            }
        }
    }, stepDuration);
}

// ========================================
// FUNÇÃO DE SUPORTE
// ========================================

function getCurrentPageInfo() {
    let section = 'Desconhecida';
    
    if (currentPage === COVER_PAGE) {
        section = 'Capa';
    } else if (currentPage >= MEMORIES_START && currentPage <= MEMORIES_END) {
        section = 'Nossas Memórias';
    } else if (currentPage >= PRESENTS_START && currentPage <= PRESENTS_END) {
        section = 'Presentes Especiais';
    } else if (currentPage >= FUTURE_START && currentPage <= FUTURE_END) {
        section = 'Nosso Futuro';
    } else if (currentPage === FINAL_PAGE) {
        section = 'Página Final';
    }
    
    return {
        page: currentPage,
        section: section,
        totalPages: totalPages
    };
}
