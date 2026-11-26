// =============================================================
// PERSONALIZA AQUÍ LOS CONTACTOS OFICIALES DE KAIZEN.
// Deja "" si todavía no tienes el perfil.
// Ejemplos de formato (NO son cuentas reales de KAIZEN):
// facebook: "https://facebook.com/tu-pagina",
// whatsapp: "https://wa.me/52TUNUMERO",
// instagram: "https://instagram.com/tu-usuario",
// tiktok: "https://www.tiktok.com/@tu-usuario",
// gmail: "tucorreo@gmail.com"
// =============================================================
const CONTACTOS = {
    facebook: "https://www.facebook.com/people/Kaizen-App/61594115469190/",
    whatsapp: "https://wa.link/1gapin",
};

document.getElementById('year').textContent = new Date().getFullYear();

const menuButton = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
menuButton.addEventListener('click', () => {
    const opened = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(opened));
    menuButton.setAttribute('aria-label', opened ? 'Cerrar menú' : 'Abrir menú');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
}));

const toast = document.getElementById('toast');
let toastTimeout;
function mostrarAviso(texto) {
    toast.textContent = texto;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 3500);
}
document.querySelectorAll('.social-card').forEach(button => {
    const platform = button.dataset.platform;
    const value = String(CONTACTOS[platform] || '').trim();
    let url = '';
    if (platform === 'gmail') {
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) url = `mailto:${value}`;
    } else {
        try {
            const candidate = new URL(value);
            if (candidate.protocol === 'https:') url = candidate.href;
        } catch (_) { /* pendiente de configurar */ }
    }
    if (url) {
        button.dataset.ready = 'true';
        button.querySelector('.social-desc').textContent = platform === 'gmail' ? 'Enviar correo' : 'Visitar perfil';
    }
    button.addEventListener('click', () => {
        if (!url) return mostrarAviso('El contacto de ' + button.querySelector('.social-title').textContent + ' aún no está configurado.');
        if (platform === 'gmail') window.location.href = url;
        else window.open(url, '_blank', 'noopener,noreferrer');
    });
});

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px 38px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}
