// ===========================
// Navegación
// ===========================
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Menú móvil
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animación del menú hamburguesa
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(45deg) translate(8px, 8px)' 
        : 'none';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(-45deg) translate(7px, -7px)' 
        : 'none';
});

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Navbar al hacer scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===========================
// Progress Bar
// ===========================
const progressBar = document.getElementById('progressBar');

window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.pageYOffset;
    const progress = (scrolled / documentHeight) * 100;
    
    progressBar.style.width = progress + '%';
});

// ===========================
// Reveal on Scroll
// ===========================
const reveals = document.querySelectorAll('.reveal');

function checkReveal() {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
}

// Inicializar reveal
window.addEventListener('scroll', checkReveal);
window.addEventListener('load', checkReveal);
checkReveal();

// ===========================
// Smooth Scroll para navegación
// ===========================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// Resaltar enlace activo en navegación
// ===========================
const sections = document.querySelectorAll('.section, .hero');

function highlightActiveLink() {
    const scrollPosition = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveLink);
window.addEventListener('load', highlightActiveLink);

// ===========================
// Animación de contadores para indicadores
// ===========================
function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        
        // Formatear el número
        const value = Math.abs(Math.round(current));
        const sign = current < 0 ? '-' : current > 0 ? '+' : '';
        const suffix = element.dataset.suffix || '';
        
        element.textContent = sign + value + suffix;
    }, 16);
}

// Observador para iniciar contadores cuando sean visibles
const indicators = document.querySelectorAll('.indicator-meta');
const indicatorObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const target = entry.target;
            const text = target.textContent;
            
            // Extraer número y símbolo
            let value = 0;
            let suffix = '';
            
            if (text.includes('%')) {
                value = parseFloat(text.replace('%', ''));
                suffix = '%';
            } else {
                value = parseFloat(text);
            }
            
            target.dataset.suffix = suffix;
            target.dataset.animated = 'true';
            
            animateCounter(target, 0, value, 1500);
        }
    });
}, { threshold: 0.5 });

indicators.forEach(indicator => {
    indicatorObserver.observe(indicator);
});

// ===========================
// Parallax suave en hero
// ===========================
const heroBackground = document.querySelector('.hero-background');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
});

// ===========================
// Animación hover para tarjetas
// ===========================
const cards = document.querySelectorAll('.objective-card, .foda-card, .indicator-card, .role-card, .risk-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(59, 130, 246, 0.1)';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.transform = 'translate(-50%, -50%) scale(0)';
        ripple.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        ripple.style.opacity = '1';
        
        card.style.position = 'relative';
        card.appendChild(ripple);
        
        setTimeout(() => {
            ripple.style.transform = 'translate(-50%, -50%) scale(20)';
            ripple.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ===========================
// Efecto de escritura para el título principal
// ===========================
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Opcional: Descomentar para activar efecto de escritura
// const heroTitle = document.querySelector('.hero-title');
// if (heroTitle) {
//     const originalText = heroTitle.textContent;
//     window.addEventListener('load', () => {
//         typeWriter(heroTitle, originalText, 30);
//     });
// }

// ===========================
// Animaciones adicionales para elementos específicos
// ===========================

// Animación de línea de tiempo
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.2 });

timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = 'all 0.6s ease';
    timelineObserver.observe(item);
});

// ===========================
// Tabla interactiva
// ===========================
const tableRows = document.querySelectorAll('.schedule-table tbody tr');

tableRows.forEach((row, index) => {
    row.style.opacity = '0';
    row.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        row.style.transition = 'all 0.5s ease';
        row.style.opacity = '1';
        row.style.transform = 'translateY(0)';
    }, index * 50);
});

// ===========================
// Mejora de accesibilidad
// ===========================

// Detectar navegación por teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ===========================
// Performance: Lazy loading para animaciones
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            lazyObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Aplicar observer a elementos que necesitan animación
document.querySelectorAll('.foda-card, .objective-card, .glossary-item').forEach(el => {
    lazyObserver.observe(el);
});

// ===========================
// Console Easter Egg
// ===========================
console.log('%c¡Bienvenido al Plan de Trabajo de la Academia! 🎓', 
    'font-size: 20px; font-weight: bold; color: #3b82f6;');
console.log('%cCarrera de Técnico en Ciencia de Datos e Información', 
    'font-size: 14px; color: #64748b;');
console.log('%cCiclo 2025-2026 | DGETI', 
    'font-size: 12px; color: #94a3b8;');

// ===========================
// Debugging: Remover en producción
// ===========================
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('Modo desarrollo activo');
}
