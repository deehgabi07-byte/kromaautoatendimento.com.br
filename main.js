// ========================================
// KROMA AUTOATENDIMENTO - JAVASCRIPT
// ========================================

// === Menu Mobile ===
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
}

// === Scroll Suave ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// === Header com Scroll ===
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    }

    lastScroll = currentScroll;
});

// === Animação de Entrada (Scroll) ===
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elementos para animar
const animateElements = document.querySelectorAll('.produto-card, .solucao-card, .diferencial-card, .avaliacao-card');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// === Formulário de Contato ===
const contatoForm = document.getElementById('contatoForm');

if (contatoForm) {
    contatoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Coletar dados do formulário
        const formData = {
            nome: document.getElementById('nome').value,
            telefone: document.getElementById('telefone').value,
            empresa: document.getElementById('empresa').value,
            tipo: document.getElementById('tipo').value,
            modelo: document.getElementById('modelo').value,
            mensagem: document.getElementById('mensagem').value
        };
        
        // Montar mensagem para WhatsApp
        let mensagemWhatsApp = `*Solicitação de Orçamento - Kroma Autoatendimento*\n\n`;
        mensagemWhatsApp += `*Nome:* ${formData.nome}\n`;
        mensagemWhatsApp += `*Telefone:* ${formData.telefone}\n`;
        mensagemWhatsApp += `*Estabelecimento:* ${formData.empresa}\n`;
        mensagemWhatsApp += `*Tipo:* ${formData.tipo}\n`;
        mensagemWhatsApp += `*Modelo de Interesse:* ${formData.modelo}\n`;
        
        if (formData.mensagem) {
            mensagemWhatsApp += `\n*Mensagem:*\n${formData.mensagem}`;
        }
        
        // Codificar para URL
        const mensagemCodificada = encodeURIComponent(mensagemWhatsApp);
        
        // Redirecionar para WhatsApp
        const whatsappURL = `https://wa.me/5515996923794?text=${mensagemCodificada}`;
        window.open(whatsappURL, '_blank');
        
        // Limpar formulário
        contatoForm.reset();
        
        // Feedback visual
        const btnSubmit = contatoForm.querySelector('button[type="submit"]');
        const textoOriginal = btnSubmit.innerHTML;
        btnSubmit.innerHTML = '<i class="fas fa-check"></i> Enviado! Redirecionando...';
        btnSubmit.style.background = '#25D366';
        
        setTimeout(() => {
            btnSubmit.innerHTML = textoOriginal;
            btnSubmit.style.background = '';
        }, 3000);
    });
}

// === Máscaras de Telefone ===
const telefoneInput = document.getElementById('telefone');

if (telefoneInput) {
    telefoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            if (value.length <= 2) {
                value = value.replace(/(\d{0,2})/, '($1');
            } else if (value.length <= 6) {
                value = value.replace(/(\d{2})(\d{0,4})/, '($1) $2');
            } else if (value.length <= 10) {
                value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
            } else {
                value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
            }
        }
        
        e.target.value = value;
    });
}

// === Contador de Visualizações (Simulado) ===
function atualizarContador() {
    const contadores = document.querySelectorAll('.contador-visitas');
    contadores.forEach(contador => {
        const valorFinal = parseInt(contador.getAttribute('data-valor'));
        let valorAtual = 0;
        const incremento = valorFinal / 50;
        
        const timer = setInterval(() => {
            valorAtual += incremento;
            if (valorAtual >= valorFinal) {
                contador.textContent = valorFinal.toLocaleString('pt-BR');
                clearInterval(timer);
            } else {
                contador.textContent = Math.floor(valorAtual).toLocaleString('pt-BR');
            }
        }, 30);
    });
}

// === Log de Analytics (Simulado) ===
function trackEvent(categoria, acao, rotulo) {
    console.log(`[Analytics] ${categoria} - ${acao}: ${rotulo}`);
    // Aqui você pode integrar com Google Analytics, Facebook Pixel, etc.
}

// Track de cliques em botões importantes
document.querySelectorAll('.btn-primary, .btn-produto, .whatsapp-float').forEach(btn => {
    btn.addEventListener('click', function() {
        const texto = this.textContent.trim() || 'WhatsApp Float';
        trackEvent('Conversão', 'Click CTA', texto);
    });
});

// Track de visualização de produtos
const produtoCards = document.querySelectorAll('.produto-card');
const produtoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const nomeProduto = entry.target.querySelector('.produto-nome').textContent;
            trackEvent('Produto', 'Visualização', nomeProduto);
            produtoObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

produtoCards.forEach(card => produtoObserver.observe(card));

// === Efeito Parallax Suave ===
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const chromeCircles = document.querySelectorAll('.chrome-circle');
    
    chromeCircles.forEach((circle, index) => {
        const speed = 0.5 + (index * 0.2);
        circle.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// === Console Log Personalizado ===
console.log('%c🎨 Kroma Autoatendimento', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
console.log('%c✨ Site desenvolvido com tecnologia de ponta', 'font-size: 14px; color: #8B5CF6;');
console.log('%c📱 WhatsApp: (15) 99692-3794', 'font-size: 12px; color: #25D366;');

// === Mensagem de Boas-Vindas (Opcional) ===
setTimeout(() => {
    console.log('%c💜 Interessado em um totem Kroma? Entre em contato!', 'font-size: 16px; color: #8B5CF6; font-weight: bold;');
}, 3000);

// === Prevenção de Spam no Formulário ===
let formSubmitCount = 0;
const MAX_SUBMITS = 3;

if (contatoForm) {
    const btnSubmit = contatoForm.querySelector('button[type="submit"]');
    
    contatoForm.addEventListener('submit', function() {
        formSubmitCount++;
        
        if (formSubmitCount >= MAX_SUBMITS) {
            btnSubmit.disabled = true;
            btnSubmit.innerHTML = '<i class="fas fa-ban"></i> Aguarde alguns minutos';
            
            setTimeout(() => {
                btnSubmit.disabled = false;
                btnSubmit.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Solicitação';
                formSubmitCount = 0;
            }, 120000); // 2 minutos
        }
    });
}

// === Lazy Loading de Imagens (Nativo) ===
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback para navegadores antigos
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// === Inicialização ===
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Kroma Autoatendimento - Site carregado com sucesso!');
    
    // Adicionar classe de carregamento
    document.body.classList.add('loaded');
});