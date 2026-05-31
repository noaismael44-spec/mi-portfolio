// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

function setTheme(theme) {
    html.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
    
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    metaTheme.setAttribute('content', theme === 'dark' ? '#1e2937' : '#6366f1');
    
    themeToggle.innerHTML = theme === 'dark' 
        ? '<i class="bi bi-sun-fill"></i>' 
        : '<i class="bi bi-moon-stars-fill"></i>';
}

const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-bs-theme');
    setTheme(current === 'light' ? 'dark' : 'light');
});

// Formulario
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button');
    const original = btn.innerHTML;
    
    btn.innerHTML = '<i class="bi bi-check-circle"></i> Mensaje Enviado';
    btn.disabled = true;
    
    setTimeout(() => {
        alert('✅ ¡Mensaje enviado con éxito! Gracias por contactarme.');
        this.reset();
        btn.innerHTML = original;
        btn.disabled = false;
    }, 1500);
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});