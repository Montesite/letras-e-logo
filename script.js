// ===== HEADER: sombra ao rolar =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// ===== BARRA DE PROGRESSO DE ROLAGEM =====
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

// ===== LINK ATIVO NO MENU CONFORME A SEÇÃO VISÍVEL =====
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const sections = Array.from(navAnchors)
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = '#' + entry.target.id;
      navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

sections.forEach((sec) => sectionObserver.observe(sec));

// ===== MENU MOBILE =====
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

function closeMobileNav() {
  mobileNav.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.querySelector('i').className = 'fas fa-bars';
}

hamburger.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
  hamburger.querySelector('i').className = open ? 'fas fa-xmark' : 'fas fa-bars';
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileNav);
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 900) closeMobileNav();
});

// ===== ANIMAÇÃO FADE-IN / ESCALONADA AO SCROLL =====
const fadeEls = document.querySelectorAll('.fade-in, .stagger');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach((el) => observer.observe(el));

// ===== TILT 3D NOS CARDS (segue o cursor) =====
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = window.matchMedia('(hover: none)').matches;

if (!reduceMotion && !isTouch) {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    const strength = 8;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${(-y * strength).toFixed(2)}deg) rotateY(${(x * strength).toFixed(2)}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ===== ESCONDE O BOTÃO FLUTUANTE QUANDO UM CTA DE WHATSAPP EQUIVALENTE JÁ ESTÁ VISÍVEL =====
const whatsappFloat = document.querySelector('.whatsapp-float');
const inlineWhatsappCtas = document.querySelectorAll('.wa-inline-cta');

if (whatsappFloat && inlineWhatsappCtas.length) {
  const visibleCtas = new Set();

  const ctaObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        visibleCtas.add(entry.target);
      } else {
        visibleCtas.delete(entry.target);
      }
    });
    whatsappFloat.classList.toggle('oculto-hero', visibleCtas.size > 0);
  }, { threshold: 0.4 });

  inlineWhatsappCtas.forEach((cta) => ctaObserver.observe(cta));
}

// ===== SPOTLIGHT QUE ACOMPANHA O CURSOR NAS SEÇÕES =====
if (!reduceMotion && !isTouch) {
  document.querySelectorAll('.hero, .section').forEach((sec) => {
    const spotlight = document.createElement('div');
    spotlight.className = 'spotlight';
    const bgImage = sec.querySelector('.bg-image');
    if (bgImage) {
      bgImage.insertAdjacentElement('afterend', spotlight);
    } else {
      sec.prepend(spotlight);
    }

    sec.addEventListener('mousemove', (e) => {
      const rect = sec.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      spotlight.style.setProperty('--sx', x + '%');
      spotlight.style.setProperty('--sy', y + '%');
    });

    sec.addEventListener('mouseenter', () => spotlight.classList.add('active'));
    sec.addEventListener('mouseleave', () => spotlight.classList.remove('active'));
  });
}

// ===== EFEITO MAGNÉTICO NOS BOTÕES PRIMÁRIOS =====
if (!reduceMotion && !isTouch) {
  document.querySelectorAll('.btn-primario').forEach((btn) => {
    const strength = 10;

    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      btn.style.transform = `translate(${(x * strength).toFixed(1)}px, ${(y * strength).toFixed(1)}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ===== ACORDEÃO DE PERGUNTAS FREQUENTES =====
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item.open').forEach((openItem) => {
      if (openItem !== item) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-answer').style.maxHeight = '0px';
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      }
    });

    item.classList.toggle('open', !isOpen);
    answer.style.maxHeight = !isOpen ? answer.scrollHeight + 'px' : '0px';
    btn.setAttribute('aria-expanded', String(!isOpen));
  });
});

// ===== BANNER DE COOKIES / LGPD (aceitar, rejeitar ou personalizar) =====
(function () {
  const COOKIE_PREFS_KEY = 'letraselogo_cookie_prefs';
  const banner = document.getElementById('cookieBanner');
  if (!banner) return;

  const modal = document.getElementById('cookieModal');
  const overlay = document.getElementById('cookieModalOverlay');
  const btnAceitarTodos = document.getElementById('cookieAceitar');
  const btnRejeitar = document.getElementById('cookieRejeitar');
  const btnPersonalizar = document.getElementById('cookiePersonalizar');
  const btnFecharModal = document.getElementById('cookieModalClose');
  const btnSalvarPrefs = document.getElementById('cookieSalvarPrefs');
  const btnRejeitarModal = document.getElementById('cookieRejeitarModal');
  const inputAnaliticos = document.getElementById('prefAnaliticos');
  const inputMarketing = document.getElementById('prefMarketing');
  const abrirPrefsLinks = document.querySelectorAll('.abrir-preferencias-cookies');

  function lerPreferencias() {
    try {
      const raw = localStorage.getItem(COOKIE_PREFS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function salvarPreferencias(prefs) {
    localStorage.setItem(COOKIE_PREFS_KEY, JSON.stringify(prefs));
    document.dispatchEvent(new CustomEvent('cookieConsentUpdated', { detail: prefs }));
  }

  function esconderBanner() {
    banner.classList.remove('visible');
  }

  function abrirModal() {
    const prefsAtuais = lerPreferencias() || { necessarios: true, analiticos: false, marketing: false };
    if (inputAnaliticos) inputAnaliticos.checked = !!prefsAtuais.analiticos;
    if (inputMarketing) inputMarketing.checked = !!prefsAtuais.marketing;
    esconderBanner();
    if (modal && overlay) {
      modal.classList.add('visible');
      overlay.classList.add('visible');
    }
  }

  function fecharModalSemSalvar() {
    if (modal && overlay) {
      modal.classList.remove('visible');
      overlay.classList.remove('visible');
    }
    if (!lerPreferencias()) {
      banner.classList.add('visible');
    }
  }

  function fecharModalComSalvamento() {
    if (modal && overlay) {
      modal.classList.remove('visible');
      overlay.classList.remove('visible');
    }
    esconderBanner();
  }

  if (!lerPreferencias()) {
    setTimeout(() => banner.classList.add('visible'), 900);
  }

  if (btnAceitarTodos) {
    btnAceitarTodos.addEventListener('click', () => {
      salvarPreferencias({ necessarios: true, analiticos: true, marketing: true });
      esconderBanner();
    });
  }

  if (btnRejeitar) {
    btnRejeitar.addEventListener('click', () => {
      salvarPreferencias({ necessarios: true, analiticos: false, marketing: false });
      esconderBanner();
    });
  }

  if (btnPersonalizar) btnPersonalizar.addEventListener('click', abrirModal);

  abrirPrefsLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      abrirModal();
    });
  });

  if (btnFecharModal) btnFecharModal.addEventListener('click', fecharModalSemSalvar);
  if (overlay) overlay.addEventListener('click', fecharModalSemSalvar);

  if (btnSalvarPrefs) {
    btnSalvarPrefs.addEventListener('click', () => {
      salvarPreferencias({
        necessarios: true,
        analiticos: inputAnaliticos ? inputAnaliticos.checked : false,
        marketing: inputMarketing ? inputMarketing.checked : false
      });
      fecharModalComSalvamento();
    });
  }

  if (btnRejeitarModal) {
    btnRejeitarModal.addEventListener('click', () => {
      salvarPreferencias({ necessarios: true, analiticos: false, marketing: false });
      fecharModalComSalvamento();
    });
  }
})();
