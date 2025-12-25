// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todos os componentes
    initNavigation();
    initFAQ();
    initContactForm();
    initPlanSelection();
    initModal();
    initScrollEffects();
});

// Navegação Responsiva
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle menu hamburger
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Fechar menu ao clicar em link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Ativar link ativo baseado na seção
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Fechar outros itens
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Alternar item atual
            item.classList.toggle('active');
        });
    });
}

// Formulário de Contato
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação básica
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !phone || !subject || !message) {
                showNotification('Por favor, preencha todos os campos.', 'error');
                return;
            }
            
            // Simular envio
            showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
            contactForm.reset();
        });
    }
}

// Seleção de Planos
function initPlanSelection() {
    const planButtons = document.querySelectorAll('.plan-select');
    
    planButtons.forEach(button => {
        button.addEventListener('click', function() {
            const plan = this.getAttribute('data-plan');
            openPlanModal(plan);
        });
    });
}

// Modal de Planos
function initModal() {
    const modal = document.getElementById('planModal');
    const closeButton = document.getElementById('modalClose');
    const checkoutForm = document.getElementById('checkoutForm');
    
    // Fechar modal
    closeButton.addEventListener('click', closeModal);
    
    // Fechar modal ao clicar fora
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Fechar com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Formulário de checkout
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação
            const name = document.getElementById('customerName').value.trim();
            const email = document.getElementById('customerEmail').value.trim();
            const phone = document.getElementById('customerPhone').value.trim();
            const operator = document.getElementById('customerOperator').value;
            const paymentMethod = document.getElementById('paymentMethod').value;
            const acceptTerms = document.getElementById('acceptTerms').checked;
            
            if (!name || !email || !phone || !operator || !paymentMethod || !acceptTerms) {
                showNotification('Por favor, preencha todos os campos e aceite os termos.', 'error');
                return;
            }
            
            // Simular processamento
            showNotification('Redirecionando para pagamento...', 'info');
            
            // Simular delay e redirecionamento
            setTimeout(() => {
                showNotification('Compra realizada com sucesso! Você receberá um email de confirmação.', 'success');
                closeModal();
                checkoutForm.reset();
            }, 2000);
        });
    }
}

function openPlanModal(plan) {
    const modal = document.getElementById('planModal');
    const modalPlanName = document.getElementById('modalPlanName');
    const summaryPlanName = document.getElementById('summaryPlanName');
    const summaryPrice = document.getElementById('summaryPrice');
    const summaryPeriod = document.getElementById('summaryPeriod');
    
    // Definir dados do plano selecionado
    let planData = {
        '2-anos': {
            name: 'Plano 2 Anos',
            price: 'R$ 149,90',
            period: 'por 24 meses'
        },
        '3-anos': {
            name: 'Plano 3 Anos',
            price: 'R$ 199,90',
            period: 'por 36 meses'
        },
        '5-anos': {
            name: 'Plano 5 Anos',
            price: 'R$ 299,90',
            period: 'por 60 meses'
        },
        'vitalicio': {
            name: 'Plano Vitalício',
            price: 'R$ 499,90',
            period: 'proteção vitalícia'
        }
    };
    
    const data = planData[plan];
    
    if (data) {
        modalPlanName.textContent = `Contratar: ${data.name}`;
        summaryPlanName.textContent = data.name;
        summaryPrice.textContent = data.price;
        summaryPeriod.textContent = data.period;
        
        // Armazenar plano selecionado em um campo hidden (se existir)
        const planInput = document.getElementById('selectedPlan');
        if (planInput) {
            planInput.value = plan;
        }
    }
    
    // Abrir modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('planModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Efeitos de Scroll
function initScrollEffects() {
    // Animação de elementos ao aparecer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const animateElements = document.querySelectorAll('.step, .benefit-card, .plan-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Sistema de Notificações
function showNotification(message, type = 'info') {
    // Remover notificação anterior se existir
    const existingNotification = document.querySelector('.notification-toast');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar notificação
    const notification = document.createElement('div');
    notification.className = `notification-toast notification-${type}`;
    
    // Ícone baseado no tipo
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    if (type === 'warning') icon = 'exclamation-triangle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Adicionar ao body
    document.body.appendChild(notification);
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : 
                     type === 'error' ? '#f8d7da' : 
                     type === 'warning' ? '#fff3cd' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : 
                type === 'error' ? '#721c24' : 
                type === 'warning' ? '#856404' : '#0c5460'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : 
                           type === 'error' ? '#f5c6cb' : 
                           type === 'warning' ? '#ffeaa7' : '#bee5eb'};
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    // Botão de fechar
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        cursor: pointer;
        margin-left: auto;
        color: inherit;
    `;
    
    closeBtn.addEventListener('click', function() {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remover após 5 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
    
    // Animação CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Máscara para telefone
function initPhoneMask() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 11) {
                value = value.substring(0, 11);
            }
            
            if (value.length > 10) {
                value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
            } else if (value.length > 6) {
                value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
            } else if (value.length > 2) {
                value = value.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
            } else if (value.length > 0) {
                value = value.replace(/^(\d{0,2})$/, '($1');
            }
            
            e.target.value = value;
        });
    });
}

// Inicializar máscara de telefone
initPhoneMask();

// Animações CSS adicionais
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .step, .benefit-card, .plan-card {
        opacity: 0;
    }
    
    .step.animate-in,
    .benefit-card.animate-in,
    .plan-card.animate-in {
        opacity: 1;
    }
    
    .step:nth-child(1) { animation-delay: 0.1s; }
    .step:nth-child(2) { animation-delay: 0.2s; }
    .step:nth-child(3) { animation-delay: 0.3s; }
    .step:nth-child(4) { animation-delay: 0.4s; }
`;
document.head.appendChild(style);