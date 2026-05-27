/**
 * BOLINHO CORE ENGINE - VCT GRUNGE EDITION
 * Scripts de Performance e Manipulação de Partículas de Combate
 */

document.addEventListener('DOMContentLoaded', () => {
    initTacticalEmberEngine();
    initTabSystem();
    initScrollAnimations();
    initFormController();
});

/* ==========================================================================
   MÓDULO 1: MOTOR DE BRASAS INCANDESCENTES (CANVAS EMBER ENGINE)
   ========================================================================== */
function initTacticalEmberEngine() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let embersArray = [];
    const numberOfEmbers = 55; // Quantidade balanceada para densidade visual ativa

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Classe de Controle de Brasas Táticas
    class Ember {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 100; // Começam abaixo da tela
            this.size = Math.random() * 3 + 0.8; // Variabilidade de tamanho
            this.speedX = Math.random() * 0.6 - 0.3; // Oscilação lateral sutil
            this.speedY = Math.random() * -1.2 - 0.4; // Velocidade de subida (ascendente)
            
            // Alternação de paleta entre o Laranja VCT e Vermelho de Combate das artes
            const colorRoll = Math.random();
            if (colorRoll > 0.6) {
                this.color = '#ff4a00'; // Laranja Puro
            } else if (colorRoll > 0.2) {
                this.color = '#ff1e00'; // Vermelho Queimado
            } else {
                this.color = '#e28743'; // Bronze de Origem
            }
            
            this.alpha = Math.random() * 0.6 + 0.2;
            this.fadeSpeed = Math.random() * 0.003 + 0.001;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.alpha -= this.fadeSpeed; // Perda de energia conforme sobem

            // Se a partícula apagar ou sair da tela superior, reseta na base do monitor
            if (this.y < -10 || this.alpha <= 0) {
                this.y = canvas.height + Math.random() * 20;
                this.x = Math.random() * canvas.width;
                this.alpha = Math.random() * 0.6 + 0.2;
                this.size = Math.random() * 3 + 0.8;
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.shadowBlur = Math.random() * 8 + 4; // Brilho pulsante nativo
            ctx.shadowColor = this.color;
            
            ctx.beginPath();
            // Formato levemente irregular para simular faíscas reais (não esferas perfeitas)
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    function init() {
        embersArray = [];
        for (let i = 0; i < numberOfEmbers; i++) {
            embersArray.push(new Ember());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < embersArray.length; i++) {
            embersArray[i].update();
            embersArray[i].draw();
        }
        requestAnimationFrame(animate);
    }

    init();
    animate();
}

/* ==========================================================================
   MÓDULO 2: NAVEGAÇÃO ENTRE ABAS DO DASHBOARD
   ========================================================================== */
function initTabSystem() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabButtons.length === 0) return;

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');
            const activeContent = document.getElementById(targetTab);
            if (activeContent) {
                activeContent.classList.add('active');
                
                // Força contagem progressiva instantânea ao carregar novos dados na aba ativa
                const elementsToCount = activeContent.querySelectorAll('.count-up');
                elementsToCount.forEach(el => runCountUpAnimation(el));
            }
        });
    });
}

/* ==========================================================================
   MÓDULO 3: INTERSECTION OBSERVER & ANIMAÇÃO DE NÚMEROS (COUNT-UP)
   ========================================================================== */
function initScrollAnimations() {
    const countElements = document.querySelectorAll('.count-up');
    if (countElements.length === 0) return;

    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px"
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetElement = entry.target;
                runCountUpAnimation(targetElement);
                statsObserver.unobserve(targetElement);
            }
        });
    }, observerOptions);

    countElements.forEach(element => statsObserver.observe(element));
}

function runCountUpAnimation(element) {
    const targetValue = parseFloat(element.getAttribute('data-target'));
    const duration = 1200; // Mais rápido e frenético (estilo eSports)
    const startValue = 0;
    const startTime = performance.now();
    const hasDecimals = element.getAttribute('data-target').includes('.');

    function updateNumber(currentTime) {
        const elapsedTime = currentTime - startTime;
        if (elapsedTime >= duration) {
            element.textContent = hasDecimals ? targetValue.toFixed(2) : Math.floor(targetValue);
            return;
        }

        const progress = elapsedTime / duration;
        const currentValue = startValue + (targetValue - startValue) * progress;
        
        element.textContent = hasDecimals ? currentValue.toFixed(2) : Math.floor(currentValue);
        requestAnimationFrame(updateNumber);
    }

    requestAnimationFrame(updateNumber);
}

/* ==========================================================================
   MÓDULO 4: DISPARO DO FORMULÁRIO DE RECRUTAMENTO MILITAR (LFT MAILTO)
   ========================================================================== */
function initFormController() {
    const form = document.getElementById('lft-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const orgName = document.getElementById('org-name').value.trim();
        const contactEmail = document.getElementById('contact-email').value.trim();
        const proposalText = document.getElementById('proposal-text').value.trim();

        const recipient = 'susienzotrentin@gmail.com';
        const subject = encodeURIComponent(`[LFT CONTRATO] ${orgName} - Proposta Competitiva`);
        
        const bodyContent = `Solicitação de Negociação de Elenco - VCB / VCT\n\nOrganização: ${orgName}\nEmail de Retorno: ${contactEmail}\n\nDetalhes da Proposta de Treinamento/Contrato:\n"${proposalText}"\n\nDocumento enviado via Terminal de Portfólio do Jogador.`;
        const body = encodeURIComponent(bodyContent);

        window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'PROPOSTA ENVIADA AO CLIENTE!';
        submitBtn.style.backgroundColor = '#00ffa3';
        submitBtn.style.color = '#0a0a0c';

        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.backgroundColor = '';
            submitBtn.style.color = '';
            form.reset();
        }, 4000);
    });
}