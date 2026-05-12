// ==========================================
// TYPING ANIMATION
// ==========================================
const words = ['մեր արվեստը', 'ձեր ուրախությունը', 'անմոռանալի պահեր', 'կատարյալ տոն'];
let wordIndex = 0, charIndex = 0, isDeleting = false;
const typedElement = document.getElementById('typed-text');

function typeEffect() {
    if (!typedElement) return;
    const currentWord = words[wordIndex];
    if (isDeleting) {
        typedElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
    }
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }
    setTimeout(typeEffect, isDeleting ? 100 : 150);
}
if (typedElement) typeEffect();

// ==========================================
// HERO SLIDER
// ==========================================
const slides = document.querySelectorAll('.hero-slider .slide');
let currentSlide = 0;
if (slides.length) setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}, 5000);

// ==========================================
// COUNTDOWN TIMER
// ==========================================
function updateCountdown() {
    const now = new Date();
    const nextEvent = new Date();
    nextEvent.setDate(now.getDate() + ((6 - now.getDay() + 7) % 7 || 7));
    nextEvent.setHours(18, 0, 0, 0);
    if (now > nextEvent) nextEvent.setDate(nextEvent.getDate() + 7);
    const diff = nextEvent - now;
    document.getElementById('days').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    document.getElementById('hours').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    document.getElementById('minutes').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    document.getElementById('seconds').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ==========================================
// MODAL CONTROL
// ==========================================
const modal = document.getElementById("orderModal");
document.getElementById("openModal")?.addEventListener('click', () => { modal.style.display = "block"; });
document.getElementById("closeModal")?.addEventListener('click', () => { modal.style.display = "none"; });
window.openPartnerModal = () => { document.getElementById("modalTitle").innerText = "Գործընկերության Հայտ"; modal.style.display = "block"; };
window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = "none"; });

// ==========================================
// FORM SUBMIT
// ==========================================
document.getElementById('orderForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    try {
        const response = await fetch(e.target.action, { method: 'POST', body: formData, headers: { 'Accept': 'application/json' } });
        if (response.ok) {
            showNotification('Շնորհակալություն: Ձեր պատվերը ուղարկված է:', 'success');
            e.target.reset();
            modal.style.display = 'none';
        } else alert('Սխալ կա');
    } catch (error) { alert('Ցանցային սխալ'); }
});

// ==========================================
// PRICE CALCULATOR
// ==========================================
document.querySelectorAll('.calc-item input').forEach(cb => cb.addEventListener('change', () => {
    let total = 0;
    document.querySelectorAll('.calc-item input:checked').forEach(c => total += parseInt(c.dataset.price || 0));
    document.getElementById('total-price').innerText = total.toLocaleString();
}));

// ==========================================
// HAMBURGER MENU
// ==========================================
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle?.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    icon?.classList.toggle("fa-bars");
    icon?.classList.toggle("fa-times");
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
    navMenu.classList.remove("active");
    const icon = menuToggle?.querySelector("i");
    if (icon) { icon.classList.add("fa-bars"); icon.classList.remove("fa-times"); }
}));

// ==========================================
// SMOOTH SCROLL & ACTIVE NAV
// ==========================================
document.querySelectorAll('.nav a').forEach(anchor => anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === "#" || targetId === "#home") return;
    const target = document.querySelector(targetId);
    if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
}));
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    document.querySelectorAll('section[id]').forEach(section => {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            document.querySelectorAll('.nav a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + section.id) link.classList.add('active');
            });
        }
    });
});

// ==========================================
// BACK TO TOP
// ==========================================
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => backToTop?.classList.toggle('show', window.scrollY > 300));
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
const observer = new IntersectionObserver((entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')), { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ==========================================
// FAQ ACCORDION
// ==========================================
document.querySelectorAll('.faq-question').forEach(q => q.addEventListener('click', () => q.parentElement.classList.toggle('active')));

// ==========================================
// NOTIFICATION SYSTEM
// ==========================================
function showNotification(message, type = 'success') {
    const notif = document.getElementById('notification');
    if (!notif) return;
    notif.textContent = message;
    notif.className = `notification ${type}`;
    notif.style.display = 'block';
    setTimeout(() => notif.style.display = 'none', 3000);
}

// ==========================================
// CART FUNCTIONALITY
// ==========================================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
function updateCartUI() {
    document.getElementById('cartCount').textContent = cart.reduce((s, i) => s + i.qty, 0);
    const cartItems = document.getElementById('cartItems');
    if (cartItems) cartItems.innerHTML = cart.length ? cart.map(i => `<div>${i.name} x${i.qty} - ${(i.price * i.qty).toLocaleString()} դրամ</div>`).join('') : '<div>Զամբյուղը դատարկ է</div>';
    document.getElementById('cartTotal').textContent = cart.reduce((s, i) => s + (i.price * i.qty), 0).toLocaleString();
    localStorage.setItem('cart', JSON.stringify(cart));
}
document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', () => {
    const card = btn.closest('.product-card');
    const name = card.querySelector('h3').innerText;
    const price = parseInt(card.querySelector('.price').innerText.replace(/[^0-9]/g, ''));
    const qty = parseInt(card.querySelector('.qty-input').value);
    const existing = cart.find(i => i.name === name);
    if (existing) existing.qty += qty;
    else cart.push({ name, price, qty });
    updateCartUI();
    showNotification(`${name} ավելացվեց զամբյուղում`);
}));
document.querySelectorAll('.qty-plus').forEach(btn => btn.addEventListener('click', () => {
    const input = btn.parentElement.querySelector('.qty-input');
    input.value = parseInt(input.value) + 1;
}));
document.querySelectorAll('.qty-minus').forEach(btn => btn.addEventListener('click', () => {
    const input = btn.parentElement.querySelector('.qty-input');
    if (parseInt(input.value) > 1) input.value = parseInt(input.value) - 1;
}));
document.getElementById('cartIcon')?.addEventListener('click', () => document.getElementById('cartModal').classList.toggle('active'));
document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (!cart.length) return alert('Զամբյուղը դատարկ է');
    const items = cart.map(i => `${i.name} x${i.qty} - ${(i.price * i.qty).toLocaleString()} դրամ`).join('%0A');
    const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    window.open(`https://wa.me/37495528505?text=🛒 Իմ պատվերը:%0A${items}%0A%0AԸնդհանուր՝ ${total.toLocaleString()} դրամ`, '_blank');
});
document.getElementById('clearCart')?.addEventListener('click', () => { cart = []; updateCartUI(); });
updateCartUI();

// ==========================================
// WISHLIST
// ==========================================
let wishes = JSON.parse(localStorage.getItem('wishes')) || [];
function displayWishes() {
    const container = document.getElementById('wishlistContainer');
    if (container) container.innerHTML = wishes.map(w => `<div class="wishlist-item"><strong>${w.name}</strong><p>${w.text}</p></div>`).join('');
}
document.getElementById('submitWishlist')?.addEventListener('click', () => {
    const name = document.getElementById('wishlistName').value;
    const text = document.getElementById('wishlistDesc').value;
    if (name && text) {
        wishes.push({ name, text });
        localStorage.setItem('wishes', JSON.stringify(wishes));
        displayWishes();
        document.getElementById('wishlistName').value = '';
        document.getElementById('wishlistDesc').value = '';
        alert('Շնորհակալություն Ձեր ցանկության համար:');
    } else alert('Լրացրեք բոլոր դաշտերը');
});
displayWishes();

// ==========================================
// TEAM MODALS
// ==========================================
const teamData = {
    armen: { name: "Արմեն Հակոբյան", category: "Հանդիսավար", description: "5 տարվա փորձ, 200+ միջոցառում", whatsapp: "37495528505", portfolio: ["https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=300"] },
    dj_arman: { name: "DJ Արման", category: "DJ", description: "10+ տարվա փորձ, լավագույն ակումբներում", whatsapp: "37495528505", portfolio: ["https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=300"] }
};
window.openTeamModal = (id) => {
    const t = teamData[id];
    if (!t) return;
    const body = document.getElementById('teamModalBody');
    body.innerHTML = `<h2>${t.name}</h2><p>${t.category}</p><p>${t.description}</p><div class="team-portfolio-grid">${t.portfolio.map(img => `<img src="${img}" style="width:100px; border-radius:10px; margin:5px;">`).join('')}</div><a href="https://wa.me/${t.whatsapp}" class="btn-primary" style="display:inline-block; margin-top:15px;">💬 WhatsApp</a><button class="btn-primary" id="closeTeamModalBtn" style="margin-top:10px;">Փակել</button>`;
    document.getElementById('teamModal').style.display = 'block';
    document.getElementById('closeTeamModalBtn')?.addEventListener('click', () => document.getElementById('teamModal').style.display = 'none');
};
document.getElementById('closeTeamModal')?.addEventListener('click', () => document.getElementById('teamModal').style.display = 'none');

// ==========================================
// AI CHATBOT
// ==========================================
const botResponses = {
    'բարև': 'Բարև Ձեզ! 👋 Ինչպես կարող եմ օգնել?',
    'գին': 'Մեր ծառայությունների գները սկսվում են 50,000 դրամից: Կոնկրետ ծառայության համար կարող եք տեսնել մեր կայքում կամ կապվել մեզ հետ:',
    'ազատ': 'Մենք աշխատում ենք երկուշաբթիից շաբաթ, ժամը 10:00-20:00',
    'կապ': 'Կարող եք կապվել մեզ հետ +374 95 528 505 կամ info@arevevent.am',
    'հասցե': 'Մեր հասցեն՝ Երևան, ք․ Հանրապետության 15',
    'առաքում': 'Առաքում Երևանում 2-3 ժամում, մարզերում 1-2 օրում։ 30,000 դրամից ավել պատվերների դեպքում անվճար է։'
};
function getBotResponse(input) {
    const lower = input.toLowerCase();
    for (const [key, resp] of Object.entries(botResponses)) if (lower.includes(key)) return resp;
    return 'Ներեցեք, ես դեռ սովորում եմ: Կարող եք կապվել մեզ հետ +374 95 528 505';
}
const chatbotIcon = document.getElementById('chatbotIcon');
const chatbotWindow = document.getElementById('chatbotWindow');
chatbotIcon?.addEventListener('click', () => chatbotWindow.classList.toggle('active'));
document.getElementById('closeChatbot')?.addEventListener('click', () => chatbotWindow.classList.remove('active'));
document.getElementById('sendChatbotMsg')?.addEventListener('click', () => {
    const input = document.getElementById('chatbotInput');
    const msg = input.value.trim();
    if (!msg) return;
    const messages = document.getElementById('chatbotMessages');
    messages.innerHTML += `<div class="user-message">${msg}</div>`;
    setTimeout(() => messages.innerHTML += `<div class="bot-message">${getBotResponse(msg)}</div>`, 500);
    input.value = '';
    messages.scrollTop = messages.scrollHeight;
});
document.getElementById('chatbotInput')?.addEventListener('keypress', (e) => { if (e.key === 'Enter') document.getElementById('sendChatbotMsg').click(); });

// ==========================================
// THEME TOGGLE
// ==========================================
const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('theme') === 'light') document.body.classList.add('light-mode');
themeToggle?.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
});

// ==========================================
// ENHANCED FEATURES - LAZY LOADING
// ==========================================
function initLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}
initLazyLoading();

console.log('Արև Իվենթ կայքը բեռնված է 🎉');
