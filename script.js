const root = document.documentElement;
const buttons = document.querySelectorAll('.theme-btn');
const progressBar = document.getElementById('progressBar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const toggles = document.querySelectorAll('.mini-btn');
const projectRows = document.querySelectorAll('.project-row');
const skillFilters = document.querySelectorAll('.skill-filter');
const skillCards = document.querySelectorAll('.skill-card');
const copyButtons = document.querySelectorAll('.copy-btn');
const toast = document.getElementById('toast');

function applyTheme(theme) {
  if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
  } else {
    root.removeAttribute('data-theme');
  }

  buttons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });

  localStorage.setItem('theme', theme);
}

const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

buttons.forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
});

function syncProgress() {
  const scrollTop = window.scrollY;
  const doc = document.documentElement;
  const scrollMax = doc.scrollHeight - window.innerHeight;
  const pct = scrollMax > 0 ? (scrollTop / scrollMax) * 100 : 0;
  progressBar.style.width = `${pct}%`;
}

window.addEventListener('scroll', syncProgress, { passive: true });
syncProgress();

toggles.forEach((btn) => {
  btn.addEventListener('click', () => {
    const more = btn.nextElementSibling;
    const opening = !more.classList.contains('open');
    more.classList.toggle('open', opening);
    btn.textContent = opening ? 'less' : 'more';
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.target === id);
      });
    });
  },
  { threshold: 0.45 }
);

sections.forEach((section) => sectionObserver.observe(section));

if (window.matchMedia('(pointer:fine)').matches) {
  projectRows.forEach((row) => {
    row.addEventListener('mousemove', (e) => {
      const rect = row.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      row.style.transform = `perspective(500px) rotateX(${(-y * 2).toFixed(2)}deg) rotateY(${(x * 2).toFixed(2)}deg)`;
    });

    row.addEventListener('mouseleave', () => {
      row.style.transform = 'perspective(500px) rotateX(0deg) rotateY(0deg)';
    });
  });
}

function applySkillFilter(group) {
  skillFilters.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.group === group);
  });

  skillCards.forEach((card) => {
    const show = group === 'all' || card.dataset.group === group;
    card.classList.toggle('dim', !show);
  });
}

skillFilters.forEach((btn) => {
  btn.addEventListener('click', () => applySkillFilter(btn.dataset.group));
});

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 1200);
}

copyButtons.forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy || '');
      showToast('Copied');
    } catch {
      showToast('Copy failed');
    }
  });
});

const shortcuts = {
  p: '#projects',
  e: '#experience',
  s: '#skills',
  c: '#contact',
};
let leader = false;

window.addEventListener('keydown', (event) => {
  const target = event.target;
  const isTyping =
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    (target && target.isContentEditable);
  if (isTyping) return;

  const key = event.key.toLowerCase();
  if (!leader) {
    if (key === 'g') {
      leader = true;
      window.setTimeout(() => {
        leader = false;
      }, 800);
    }
    return;
  }

  leader = false;
  const hash = shortcuts[key];
  if (!hash) return;
  const section = document.querySelector(hash);
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
