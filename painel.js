// Scripts específicos para o painel do cliente

// Inicializar painel
function initPainel() {
    // Verificar autenticação (simulado)
    const isAuthenticated = localStorage.getItem('chipguard_authenticated');
    
    if (!isAuthenticated && window.location.pathname.includes('painel.html')) {
        window.location.href = 'login.html';
        return;
    }
    
    // Configurar logout
    const logoutButtons = document.querySelectorAll('.logout');
    logoutButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#sair') {
                e.preventDefault();
            }
            
            if (confirm('Tem certeza que deseja sair?')) {
                localStorage.removeItem('chipguard_authenticated');
                window.location.href = 'login.html';
            }
        });
    });
    
    // Simular dados do usuário
    loadUserData();
    loadNumbersData();
    loadActivities();
    loadCertificates();
    
    // Configurar datepicker para inputs de data
    initDateInputs();
    
    // Configurar gráficos (se necessário)
    initCharts();
    
    // Configurar upload de arquivos
    initFileUploads();
}

// Carregar dados do usuário
function loadUserData() {
    // Simular dados do usuário
    const userData = {
        name: 'Carlos Silva',
        email: 'carlos@email.com',
        phone: '(11) 98765-4321',
        plan: 'Premium',
        since: '15/12/2022',
        status: 'Ativo'
    };
    
    // Atualizar elementos na página
    const userNameElements = document.querySelectorAll('.user-name');
    const userEmailElements = document.querySelectorAll('.user-email, .user-email-placeholder');
    const userPlanElements = document.querySelectorAll('.user-plan, .user-plan-placeholder');
    
    userNameElements.forEach(el => {
        if (el.classList.contains('user-name')) {
            el.textContent = userData.name;
        }
    });
    
    userEmailElements.forEach(el => {
        if (el.classList.contains('user-email') || el.classList.contains('user-email-placeholder')) {
            el.textContent = userData.email;
        }
    });
    
    userPlanElements.forEach(el => {
        if (el.classList.contains('user-plan') || el.classList.contains('user-plan-placeholder')) {
            el.textContent = userData.plan;
        }
    });
}

// Carregar dados dos números
function loadNumbersData() {
    const numbersData = [
        {
            number: '(11) 98765-4321',
            alias: 'Principal',
            operator: 'TIM',
            plan: 'Vitalício',
            expiration: '15/12/2028',
            status: 'active',
            daysLeft: 1825
        },
        {
            number: '(11) 99876-5432',
            alias: 'Comercial',
            operator: 'Vivo',
            plan: '3 Anos',
            expiration: '22/05/2025',
            status: 'active',
            daysLeft: 247
        },
        {
            number: '(11) 91234-5678',
            alias: 'Familiar',
            operator: 'Claro',
            plan: '5 Anos',
            expiration: '30/11/2027',
            status: 'warning',
            daysLeft: 730
        }
    ];
    
    // Atualizar contador de números
    const numbersCount = document.querySelector('.stat-value:first-child');
    if (numbersCount) {
        numbersCount.textContent = numbersData.length;
    }
    
    // Atualizar contador de dias
    const daysCount = document.querySelector('.stat-value:nth-child(2)');
    if (daysCount) {
        const minDays = Math.min(...numbersData.map(n => n.daysLeft));
        daysCount.textContent = minDays;
    }
}

// Carregar atividades
function loadActivities() {
    const activities = [
        {
            type: 'success',
            icon: 'fa-check-circle',
            title: 'Proteção ativada',
            description: 'Número (11) 98765-4321 protegido com sucesso',
            time: 'Hoje, 14:30'
        },
        {
            type: 'info',
            icon: 'fa-file-invoice-dollar',
            title: 'Pagamento confirmado',
            description: 'Fatura #20231215-001 paga via cartão de crédito',
            time: 'Ontem, 10:15'
        },
        {
            type: 'warning',
            icon: 'fa-sync-alt',
            title: 'Renovação programada',
            description: 'Renovação automática configurada para (11) 99876-5432',
            time: '3 dias atrás'
        },
        {
            type: 'info',
            icon: 'fa-certificate',
            title: 'Certificado emitido',
            description: 'Certificado de propriedade gerado para (11) 98765-4321',
            time: '1 semana atrás'
        }
    ];
    
    // Se houver container de atividades, atualizar
    const activitiesContainer = document.querySelector('.activities-list');
    if (activitiesContainer) {
        activitiesContainer.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon ${activity.type}">
                    <i class="fas ${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <h4>${activity.title}</h4>
                    <p>${activity.description}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `).join('');
    }
}

// Carregar certificados
function loadCertificates() {
    const certificates = [
        {
            type: 'file-certificate',
            title: 'Certificado de Propriedade',
            number: '(11) 98765-4321',
            validity: '15/12/2028',
            status: 'Ativo e válido'
        },
        {
            type: 'shield-alt',
            title: 'Certificado ANATEL',
            number: '(11) 99876-5432',
            validity: '22/05/2025',
            status: 'Em conformidade'
        },
        {
            type: 'user-shield',
            title: 'Certificado LGPD',
            protocol: 'LGPD-2023-00123',
            validity: '01/12/2023',
            status: 'Proteção de dados'
        }
    ];
    
    // Se houver container de certificados, atualizar
    const certificatesContainer = document.querySelector('.certificates-grid');
    if (certificatesContainer) {
        certificatesContainer.innerHTML = certificates.map(cert => `
            <div class="certificate-card">
                <div class="certificate-header">
                    <i class="fas ${cert.type}"></i>
                    <h3>${cert.title}</h3>
                </div>
                <div class="certificate-body">
                    ${cert.number ? `<p><strong>Número:</strong> ${cert.number}</p>` : ''}
                    ${cert.protocol ? `<p><strong>Protocolo:</strong> ${cert.protocol}</p>` : ''}
                    <p><strong>Validade:</strong> ${cert.validity}</p>
                    <p><strong>Status:</strong> ${cert.status}</p>
                </div>
                <div class="certificate-footer">
                    <button class="btn btn-outline btn-sm" onclick="viewCertificate('${cert.title}')">
                        <i class="fas fa-eye"></i> Visualizar
                    </button>
                    <button class="btn btn-outline btn-sm" onclick="downloadCertificate('${cert.title}')">
                        <i class="fas fa-download"></i> PDF
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// Visualizar certificado
function viewCertificate(title) {
    alert(`Visualizando certificado: ${title}\n\nEsta funcionalidade abriria o certificado em uma nova janela.`);
}

// Download certificado
function downloadCertificate(title) {
    alert(`Iniciando download do certificado: ${title}\n\nO download começará automaticamente.`);
}

// Configurar inputs de data
function initDateInputs() {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if (!input.value) {
            const today = new Date().toISOString().split('T')[0];
            input.value = today;
        }
    });
}

// Configurar gráficos (simplificado)
function initCharts() {
    // Esta função inicializaria gráficos se estivéssemos usando uma biblioteca como Chart.js
    // Por enquanto, é apenas um placeholder
    console.log('Gráficos inicializados (se houver biblioteca de gráficos)');
}

// Configurar upload de arquivos
function initFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const fileName = this.files[0]?.name || 'Nenhum arquivo selecionado';
            const label = this.nextElementSibling;
            
            if (label && label.classList.contains('custom-file-label')) {
                label.textContent = fileName;
            }
        });
    });
}

// Exportar dados
function exportData(type) {
    switch(type) {
        case 'numbers':
            alert('Exportando lista de números protegidos...');
            break;
        case 'invoices':
            alert('Exportando histórico de faturas...');
            break;
        case 'certificates':
            alert('Exportando certificados...');
            break;
        default:
            alert('Exportando dados do painel...');
    }
    
    // Simular download
    setTimeout(() => {
        alert('Exportação concluída! O arquivo foi baixado.');
    }, 1000);
}

// Filtro de tabela
function filterTable(tableId, inputId) {
    const input = document.getElementById(inputId);
    const table = document.getElementById(tableId);
    
    if (!input || !table) return;
    
    input.addEventListener('keyup', function() {
        const filter = this.value.toLowerCase();
        const rows = table.querySelectorAll('tbody tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(filter) ? '' : 'none';
        });
    });
}

// Ordenação de tabela
function sortTable(tableId, columnIndex) {
    const table = document.getElementById(tableId);
    if (!table) return;
    
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    const isAscending = table.getAttribute('data-sort-direction') !== 'asc';
    
    rows.sort((a, b) => {
        const aValue = a.children[columnIndex].textContent.trim();
        const bValue = b.children[columnIndex].textContent.trim();
        
        // Tentar converter para número se possível
        const aNum = parseFloat(aValue.replace(/[^\d.-]/g, ''));
        const bNum = parseFloat(bValue.replace(/[^\d.-]/g, ''));
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return isAscending ? aNum - bNum : bNum - aNum;
        }
        
        // Caso contrário, ordenar como string
        return isAscending 
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
    });
    
    // Reordenar as linhas
    rows.forEach(row => tbody.appendChild(row));
    
    // Atualizar direção da ordenação
    table.setAttribute('data-sort-direction', isAscending ? 'asc' : 'desc');
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar navegação básica
    initNavigation();
    
    // Inicializar painel se estivermos na página do painel
    if (document.body.classList.contains('painel-page')) {
        initPainel();
        
        // Configurar filtros e ordenação
        filterTable('numbersTable', 'searchNumbers');
        
        // Adicionar eventos de ordenação
        const sortableHeaders = document.querySelectorAll('th[data-sortable]');
        sortableHeaders.forEach((header, index) => {
            header.style.cursor = 'pointer';
            header.addEventListener('click', () => sortTable('numbersTable', index));
        });
    }
    
    // Se estivermos na página de login, configurar autenticação simulada
    if (document.body.classList.contains('login-page')) {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Simular autenticação bem-sucedida
                localStorage.setItem('chipguard_authenticated', 'true');
                
                // Redirecionar para o painel
                window.location.href = 'painel.html';
            });
        }
    }
});

// Função global para exibir loading
function showLoading(message = 'Carregando...') {
    const loadingEl = document.createElement('div');
    loadingEl.className = 'loading-overlay';
    loadingEl.innerHTML = `
        <div class="loading-content">
            <div class="spinner"></div>
            <p>${message}</p>
        </div>
    `;
    
    // Estilos inline
    loadingEl.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    `;
    
    const loadingContent = loadingEl.querySelector('.loading-content');
    loadingContent.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 10px;
        text-align: center;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    
    const spinner = loadingEl.querySelector('.spinner');
    spinner.style.cssText = `
        border: 4px solid #f3f3f3;
        border-top: 4px solid var(--primary-blue);
        border-radius: 50%;
        width: 40px;
        height: 40px;
        animation: spin 1s linear infinite;
        margin: 0 auto 15px;
    `;
    
    // Adicionar animação
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(loadingEl);
    return loadingEl;
}

function hideLoading(loadingEl) {
    if (loadingEl && loadingEl.parentNode) {
        loadingEl.remove();
    }
}