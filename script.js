const plansData = {
    normal: [
        { name: 'Avulsa', price: '20', icon: '🍲', features: ['Refeição Completa', 'Ideal para Testar', 'Entrega no Almoço'] },
        { name: 'Semanal (5 dias)', price: '95', icon: '📅', features: ['R$ 19,00 por dia', 'Economia de R$ 5', 'Variedade Diária', 'Pagamento Antecipado'], hot: true },
        { name: 'Quinzenal (10 dias)', price: '180', icon: '📆', features: ['R$ 18,00 por dia', 'Economia de R$ 20', 'Pule dias se precisar', 'Favoritos Garantidos'] },
        { name: 'Mensal (22 dias)', price: '370', icon: '🗓️', features: ['R$ 16,80 por dia', 'Economia de R$ 70', 'Ganhe Brindes Semanais', 'Atendimento VIP', 'Sobremesas Grátis'] }
    ],
    fit: [
        { name: 'Avulsa Fit', price: '25', icon: '🥗', features: ['Alta Proteína', 'Legumes Selecionados', 'Opção Integral'] },
        { name: 'Semanal (5 dias)', price: '115', icon: '🥑', features: ['R$ 23,00 por dia', 'Balanço Nutricional', 'Ideal para Treino', 'Pagamento Antecipado'], hot: true },
        { name: 'Quinzenal (10 dias)', price: '220', icon: '💪', features: ['R$ 22,00 por dia', 'Foco em Resultados', 'Legumes Extras', 'Flexibilidade'] },
        { name: 'Mensal (22 dias)', price: '480', icon: '🏆', features: ['R$ 21,80 por dia', 'Economia de R$ 70', 'Brindes Saudáveis', 'Acompanhamento', 'Proteína Extra'] }
    ]
};

const menuData = {
    segunda: {
        normal: ['Frango grelhado', 'Arroz + Feijão', 'Legumes do dia', 'Carne moída (Opção 2)', 'Purê de batata'],
        fit: ['Frango grelhado extra', 'Arroz integral', 'Mix de legumes vapor', 'Porção extra de proteína']
    },
    terca: {
        normal: ['Strogonoff de frango', 'Arroz branco', 'Batata palha crocante', 'Carne acebolada (Opção 2)', 'Feijão caseiro'],
        fit: ['Carne em tiras acebolada', 'Legumes salteados', 'Salada fresca do chef', 'Proteína reforçada']
    },
    quarta: {
        normal: ['Frango ao molho', 'Arroz + Feijão', 'Macarrão com carne moída', 'Seleta de legumes'],
        fit: ['Frango desfiado premium', 'Batata doce assada', 'Brócolis e cenoura', 'Sem carboidratos simples']
    },
    quinta: {
        normal: ['Carne em cubos suculenta', 'Arroz + Feijão', 'Frango empanado', 'Purê de batata real'],
        fit: ['Frango grelhado com ervas', 'Mix de legumes assados', 'Proteína selecionada', 'Opção low carb']
    },
    sexta: {
        normal: ['Feijoada Leve especial', 'Arroz branco', 'Farofa crocante', 'Couve refogada', 'Frango grelhado (Opção 2)'],
        fit: ['Carne moída magra', 'Mix de legumes coloridos', 'Opção integral disponível', 'Proteína extra fit']
    }
};

let currentPlanType = 'normal';

function renderPlans(type) {
    const container = document.getElementById('plans-container');
    container.innerHTML = '';
    
    plansData[type].forEach(plan => {
        const card = document.createElement('div');
        card.className = `plan-card glass ${plan.hot ? 'hot' : ''}`;
        
        const message = encodeURIComponent(`Olá! Gostaria de saber mais sobre o Plano ${plan.name} (${type === 'fit' ? 'Linha Fit' : 'Tradicional'}).`);
        const whatsappUrl = `https://wa.me/5565992013812?text=${message}`;

        card.innerHTML = `
            <span style="font-size: 3rem; margin-bottom: 1rem;">${plan.icon}</span>
            <h3>${plan.name}</h3>
            <div class="plan-price"><span>R$</span> ${plan.price}</div>
            <ul class="plan-features">
                ${plan.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
            <a href="${whatsappUrl}" class="btn ${plan.hot ? 'btn-primary' : 'btn-secondary'}" target="_blank">Escolher Este</a>
        `;
        container.appendChild(card);
    });
}

// Scroll Reveal Logic
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;
        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', reveal);
// Trigger once on load
reveal();

function renderMenu(day) {
    const content = document.getElementById('menu-content');
    const data = menuData[day];
    
    content.innerHTML = `
        <div class="menu-card">
            <h4>🥘 Marmita Normal (${day.charAt(0).toUpperCase() + day.slice(1)})</h4>
            <ul>
                ${data.normal.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
        <div class="menu-card" style="border-left: 1px solid #e2e8f0;">
            <h4>🥗 Marmita Fit (${day.charAt(0).toUpperCase() + day.slice(1)})</h4>
            <ul>
                ${data.fit.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
    `;
    
    // Animation trigger
    content.style.opacity = 0;
    setTimeout(() => {
        content.style.opacity = 1;
        content.style.transition = 'opacity 0.5s ease';
    }, 50);
}

// Initial renders
renderPlans('normal');
renderMenu('segunda');

// Event Listeners
document.getElementById('plan-toggle').addEventListener('click', function() {
    this.classList.toggle('active');
    currentPlanType = this.classList.contains('active') ? 'fit' : 'normal';
    
    const labelNormal = document.getElementById('label-normal');
    const labelFit = document.getElementById('label-fit');
    
    if(currentPlanType === 'fit') {
        labelFit.style.color = 'var(--primary)';
        labelFit.style.fontWeight = '700';
        labelNormal.style.color = 'var(--text-muted)';
        labelNormal.style.fontWeight = '400';
    } else {
        labelNormal.style.color = 'var(--primary)';
        labelNormal.style.fontWeight = '700';
        labelFit.style.color = 'var(--text-muted)';
        labelFit.style.fontWeight = '400';
    }
    
    renderPlans(currentPlanType);
});

document.getElementById('menu-tabs').addEventListener('click', (e) => {
    if(e.target.classList.contains('tab-btn')) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        renderMenu(e.target.dataset.day);
    }
});

// Smooth reveal on scroll (optional mini-implementation)
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '0.5rem 2rem';
        header.style.width = '90%';
    } else {
        header.style.padding = '0.75rem 2rem';
        header.style.width = '95%';
    }
});
