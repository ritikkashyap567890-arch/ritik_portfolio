/* ===== CURSOR GLOW ===== */
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

/* ===== NAV SCROLL ===== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

/* ===== HAMBURGER MENU ===== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ===== ACTIVE NAV HIGHLIGHT ===== */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

/* ===== TYPEWRITER ===== */
const roles = [
  'Digital Marketer',
  'Meta Ads Specialist',
  'SEO Expert',
  'WordPress Developer',
  'Content Strategist'
];
let roleIdx = 0, charIdx = 0, deleting = false;
const typeEl = document.getElementById('typewriter');

function typeWrite() {
  const current = roles[roleIdx];
  if (!deleting) {
    typeEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeWrite, 1800);
      return;
    }
  } else {
    typeEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeWrite, deleting ? 60 : 90);
}
typeWrite();

/* ===== SCROLL REVEAL ===== */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

/* ===== ANIMATE SKILL BARS ===== */
const skillFills = document.querySelectorAll('.skill-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
skillFills.forEach(bar => barObserver.observe(bar));

/* ===== EMAILJS SETUP =====
 * SETUP STEPS (takes ~3 minutes):
 * 1. Go to https://www.emailjs.com and create a FREE account
 * 2. Dashboard → Email Services → Add Service → choose Gmail → Connect your Gmail
 *    Copy the Service ID (looks like: service_xxxxxxx) → paste below as EMAILJS_SERVICE_ID
 * 3. Dashboard → Email Templates → Create Template
 *    Use these variables in the template body:
 *      From: {{from_name}} ({{from_email}})
 *      Subject: {{subject}}
 *      Message: {{message}}
 *    Copy the Template ID (looks like: template_xxxxxxx) → paste below as EMAILJS_TEMPLATE_ID
 * 4. Dashboard → Account → Public Key (looks like: xxxxxxxxxxxxxxx) → paste below as EMAILJS_PUBLIC_KEY
 * ========================= */
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. 'AbCdEfGhIjKlMnOp'

// Initialise EmailJS with your public key
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

/* ===== CONTACT FORM SUBMIT ===== */
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    // Basic guard — don't send if keys haven't been filled in
    if (
      EMAILJS_SERVICE_ID  === 'YOUR_SERVICE_ID'  ||
      EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
      EMAILJS_PUBLIC_KEY  === 'YOUR_PUBLIC_KEY'
    ) {
      alert('⚠️ Please add your EmailJS credentials in scripts.js first.\nSee the setup comments at the top of the EMAILJS section.');
      return;
    }

    // Sending state
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.75';

    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
      .then(() => {
        submitBtn.textContent = '✅ Message Sent!';
        submitBtn.style.background = '#00c48c';
        submitBtn.style.opacity = '1';
        contactForm.reset();
        setTimeout(() => {
          submitBtn.textContent = 'Send Message ✈️';
          submitBtn.style.background = '';
          submitBtn.disabled = false;
        }, 4000);
      })
      .catch(err => {
        console.error('EmailJS error:', err);
        submitBtn.textContent = '❌ Failed — Try Again';
        submitBtn.style.background = '#ff4d4d';
        submitBtn.style.opacity = '1';
        submitBtn.disabled = false;
        setTimeout(() => {
          submitBtn.textContent = 'Send Message ✈️';
          submitBtn.style.background = '';
        }, 4000);
      });
  });
}

/* ===== SMOOTH SECTION ENTRANCE ===== */
// Trigger reveals already in viewport on load
window.addEventListener('load', () => {
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
  skillFills.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 40) {
      bar.classList.add('animated');
    }
  });
});
