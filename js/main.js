/* ================================
   HAMBURGER MENU
   ================================ */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const icon = hamburger.querySelector('i');
  icon.classList.toggle('ti-menu-2');
  icon.classList.toggle('ti-x');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const icon = hamburger.querySelector('i');
    icon.classList.add('ti-menu-2');
    icon.classList.remove('ti-x');
  });
});

/* ================================
   NAVBAR BLUR AL SCROLL
   ================================ */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.style.borderBottomColor = 'rgba(0,255,148,0.15)';
  } else {
    navbar.style.borderBottomColor = '';
  }
});

/* ================================
   TYPEWRITER EFFECT
   ================================ */
const roles = [
  'Full Stack Developer',
  'Backend Developer',
  'Python Developer',
  'SQL Developer',
];

const typewriterEl = document.getElementById('typewriter');
let roleIndex   = 0;
let charIndex   = 0;
let isDeleting  = false;
let isPausing   = false;

function type() {
  const currentRole = roles[roleIndex];

  if (isPausing) return;

  if (!isDeleting) {
    // Escribiendo
    typewriterEl.textContent = currentRole.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      // Terminó de escribir → pausa antes de borrar
      isPausing = true;
      setTimeout(() => {
        isPausing  = false;
        isDeleting = true;
      }, 1800);
    }
  } else {
    // Borrando
    typewriterEl.textContent = currentRole.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      // Terminó de borrar → siguiente rol
      isDeleting = false;
      roleIndex  = (roleIndex + 1) % roles.length;
    }
  }
}

// Velocidad de escritura y borrado
setInterval(() => {
  type();
}, isDeleting ? 60 : 100);

// Fix: la velocidad cambia dinámicamente
setInterval(type, 80);

/* ================================
   SCROLL REVEAL
   ================================ */
// ===== SCROLL REVEAL =====
(function () {
  const items = document.querySelectorAll(
    '.project-card, .cert-card, .skills-group, .timeline__card'
  );

  if (!('IntersectionObserver' in window)) return;

  items.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(el => observer.observe(el));
})();
/* ================================
   SCROLL PROGRESS BAR
   ================================ */
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  const scrollTop    = window.scrollY;
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  scrollProgress.style.width = scrollPercent + '%';
});
/* ================================
   CURSOR PERSONALIZADO
   ================================ */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

window.addEventListener('mousemove', (e) => {
  cursor.style.left         = e.clientX + 'px';
  cursor.style.top          = e.clientY + 'px';
  cursorFollower.style.left = e.clientX + 'px';
  cursorFollower.style.top  = e.clientY + 'px';
});

// Efecto hover en links y botones
const hoverEls = document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card');

hoverEls.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('cursor-dot--hover');
    cursorFollower.classList.add('cursor-follower--hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('cursor-dot--hover');
    cursorFollower.classList.remove('cursor-follower--hover');
  });
});

// ===== HERO MATRIX =====
const canvas = document.getElementById('heroMatrix');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const chars = '01アイウエオカキクケコ{}[]<>/\\;def return import class const let var SELECT FROM WHERE';
const charArr = chars.split('');
const fontSize = 13;
const cols = Math.floor(canvas.width / fontSize);
const drops = Array(cols).fill(1);

function drawMatrix() {
  ctx.fillStyle = 'rgba(10, 15, 30, 0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#00ff94';
  ctx.font = fontSize + 'px Fira Code, monospace';

  for (let i = 0; i < drops.length; i++) {
    const char = charArr[Math.floor(Math.random() * charArr.length)];
    ctx.fillText(char, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(drawMatrix, 45);

const filterBtns = document.querySelectorAll('.filter-btn');
const certCards = document.querySelectorAll('.cert-card');
 
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
    certCards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

/* ===== FORMULARIO DE CONTACTO (Web3Forms) ===== */
(function () {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form || !status) return;

  const button = form.querySelector('button[type="submit"]');

  // Texto según el idioma activo (con respaldo en español)
  const t = (key) => translations[currentLang]?.[key] ?? translations.es[key];

  function showStatus(key, type) {
    status.textContent = t(key);
    status.classList.remove('form-status--ok', 'form-status--error');
    if (type) status.classList.add('form-status--' + type);
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Honeypot: si está marcado, es un bot. Se descarta en silencio.
    if (form.botcheck.checked) return;

    button.disabled = true;
    showStatus('form_sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
        signal: AbortSignal.timeout(15000),
      });
      const data = await response.json();

      if (data.success) {
        showStatus('form_ok', 'ok');
        form.reset();
      } else {
        showStatus('form_error', 'error');
      }
    } catch (error) {
      showStatus('form_network', 'error');
    } finally {
      button.disabled = false;
    }
  });
})();

