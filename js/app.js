import { KINTSU_RELEASE } from './config.js';
import { TRANSLATIONS } from './i18n.js';
import { renderQrSvg } from './qr.js';

const THEME_STORAGE_KEY = 'kintsu_landing_theme';
const LANG_STORAGE_KEY = 'kintsu_landing_lang';

const BASE_TASKS = [
  { baseMin: 90 },
  { baseMin: 45 },
  { baseMin: 30 },
];

const ENERGY_PROFILES = {
  1: { rescue: true, times: [20, 10, 10], labelEs: '1 / 5 · Agotado', labelEn: '1 / 5 · Depleted' },
  2: { rescue: true, times: [25, 15, 10], labelEs: '2 / 5 · Baja', labelEn: '2 / 5 · Low' },
  3: { rescue: false, times: [60, 30, 20], labelEs: '3 / 5 · Serena', labelEn: '3 / 5 · Steady' },
  4: { rescue: false, times: [75, 40, 25], labelEs: '4 / 5 · Alta', labelEn: '4 / 5 · High' },
  5: { rescue: false, times: [90, 45, 30], labelEs: '5 / 5 · Plena', labelEn: '5 / 5 · Peak' },
};

const state = {
  theme: 'dark',
  lang: 'es',
  energy: 2,
  lastFocusedBeforeModal: null,
};

function resolveTranslation(dict, path) {
  if (!dict || !path) return undefined;
  if (Object.prototype.hasOwnProperty.call(dict, path)) return dict[path];
  return path.split('.').reduce((acc, key) => (acc && typeof acc === 'object' ? acc[key] : undefined), dict);
}

function t(key, fallback = '') {
  const dict = TRANSLATIONS?.[state.lang] || TRANSLATIONS?.es;
  const val = resolveTranslation(dict, key);
  return typeof val === 'string' ? val : fallback;
}

function hydrateReleaseData() {
  const r = KINTSU_RELEASE || {};
  const downloadName = `kintsu-${r.version || 'v1.0.2'}.apk`;

  document.querySelectorAll('[data-apk-link]').forEach((el) => {
    if (r.apkDownloadUrl) {
      el.setAttribute('href', r.apkDownloadUrl);
    }
    el.setAttribute('download', downloadName);
  });

  document.querySelectorAll('[data-release]').forEach((el) => {
    const field = el.getAttribute('data-release');
    if (field && r[field]) {
      el.textContent = r[field];
    }
  });

  const githubLink = document.getElementById('footer-github-link');
  if (githubLink && r.githubRepoUrl) {
    githubLink.setAttribute('href', r.githubRepoUrl);
  }

  renderApkQr();
}

function renderApkQr() {
  const container = document.getElementById('apk-qr-container');
  const url = KINTSU_RELEASE?.apkDownloadUrl;
  if (!container || !url) return;

  try {
    const label =
      state.lang === 'en'
        ? `QR code to download Kintsu ${KINTSU_RELEASE.version || ''} APK`
        : `Código QR para descargar el APK de Kintsu ${KINTSU_RELEASE.version || ''}`;
    container.innerHTML = renderQrSvg(url, {
      margin: 4,
      dark: '#0D0C0F',
      light: '#FAF7F2',
      label,
    });
  } catch (err) {
    console.error('[Kintsu] Error rendering QR code:', err);
  }
}

function applyTheme(theme) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  state.theme = normalized;
  document.documentElement.setAttribute('data-theme', normalized);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', normalized === 'dark' ? '#0D0C0F' : '#F6F1E9');
  }

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    const isLight = normalized === 'light';
    toggleBtn.setAttribute('aria-pressed', String(isLight));
    const icon = toggleBtn.querySelector('.theme-icon');
    if (icon) icon.textContent = isLight ? '☾' : '☀';
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage errors in private browsing modes
  }
}

function applyLanguage(lang) {
  const normalized = lang === 'en' ? 'en' : 'es';
  state.lang = normalized;
  document.documentElement.setAttribute('lang', normalized);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const translated = resolveTranslation(TRANSLATIONS?.[normalized], key);
    if (typeof translated === 'string' && translated.length > 0) {
      el.textContent = translated;
    }
  });

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = normalized.toUpperCase();
  }

  try {
    localStorage.setItem(LANG_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage errors
  }

  updateRescueSimulator(state.energy);
  renderApkQr();
}

function updateRescueSimulator(level) {
  const numeric = Math.min(5, Math.max(1, Number(level) || 2));
  state.energy = numeric;
  const profile = ENERGY_PROFILES[numeric];

  document.querySelectorAll('.energy-btn[data-energy]').forEach((btn) => {
    const active = Number(btn.getAttribute('data-energy')) === numeric;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const readout = document.getElementById('energy-readout');
  if (readout) {
    readout.textContent = state.lang === 'en' ? profile.labelEn : profile.labelEs;
  }

  const sim = document.getElementById('rescue-simulator');
  if (sim) {
    sim.classList.toggle('is-rescue', profile.rescue);
    sim.setAttribute('data-rescue', String(profile.rescue));
  }

  const totalBase = BASE_TASKS.reduce((acc, item) => acc + item.baseMin, 0);
  const totalAdjusted = profile.times.reduce((acc, min) => acc + min, 0);

  profile.times.forEach((minutes, index) => {
    const baseMin = BASE_TASKS[index].baseMin;
    const isReduced = minutes < baseMin;
    const card = document.querySelector(`.task-card[data-task-index="${index}"]`);
    const baseEl = document.querySelector(`[data-task-base="${index}"]`);
    const arrowEl = document.querySelector(`[data-task-arrow="${index}"]`);
    const timeEl = document.querySelector(`[data-task-time="${index}"]`);

    if (card) card.classList.toggle('is-rescued', profile.rescue);
    if (baseEl) baseEl.hidden = !isReduced;
    if (arrowEl) arrowEl.hidden = !isReduced;
    if (timeEl) {
      timeEl.textContent = `${minutes} min`;
      timeEl.classList.toggle('duration-rescued', profile.rescue);
    }
  });

  const totalLoadEl = document.getElementById('rescue-total-load');
  if (totalLoadEl) {
    totalLoadEl.textContent =
      totalAdjusted === totalBase
        ? `${totalBase} min`
        : `${totalBase} min → ${totalAdjusted} min`;
  }

  const banner = document.getElementById('rescue-banner');
  const bannerBadge = document.getElementById('rescue-banner-badge');
  const bannerTitle = document.getElementById('rescue-banner-title');
  const bannerDesc = document.getElementById('rescue-banner-desc');
  if (banner) {
    banner.classList.toggle('is-rescue', profile.rescue);
    banner.classList.toggle('is-steady', !profile.rescue);
  }
  if (bannerBadge) {
    bannerBadge.textContent = profile.rescue
      ? (state.lang === 'en' ? 'RESCUE' : 'RESCATE')
      : (state.lang === 'en' ? 'STEADY' : 'RITMO');
  }

  if (bannerTitle && bannerDesc) {
    if (profile.rescue) {
      bannerTitle.textContent = t(
        'rescue.bannerActiveTitle',
        state.lang === 'en' ? 'Rescue Mode Activated' : 'Modo Rescate Activado'
      );
      bannerDesc.textContent = t(
        'rescue.bannerActiveDesc',
        state.lang === 'en'
          ? 'Your 3 Core Wins compress to their minimum viable version so you honor the day without burning out.'
          : 'Tus 3 Victorias Troncales se comprimen a su versión mínima viable para honrar el día sin quemarte.'
      );
    } else {
      bannerTitle.textContent = t(
        'rescue.bannerNormalTitle',
        state.lang === 'en' ? 'Standard Rhythm Active' : 'Ritmo Estándar Activo'
      );
      bannerDesc.textContent = t(
        'rescue.bannerNormalDesc',
        state.lang === 'en'
          ? 'Your energy supports full focus blocks with balanced recovery and uninterrupted deep work.'
          : 'Tu energía permite bloques completos de enfoque con recuperación equilibrada y trabajo profundo sostenido.'
      );
    }
  }
}

function setupCopySha() {
  const copyBtn = document.getElementById('copy-sha-btn');
  if (!copyBtn) return;

  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    const sha = KINTSU_RELEASE?.sha256 || document.getElementById('apk-sha256')?.textContent?.trim();
    if (!sha) return;

    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(sha);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = sha;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (copied) {
      const originalLabel = t('download.copySha', state.lang === 'en' ? 'Copy SHA-256' : 'Copiar SHA-256');
      const copiedLabel = t('download.copiedSha', state.lang === 'en' ? 'Copied' : 'Copiado');
      copyBtn.textContent = copiedLabel;
      copyBtn.classList.add('is-copied');

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.textContent = originalLabel;
        copyBtn.classList.remove('is-copied');
      }, 2000);
    }
  });
}

function setupInstallModal() {
  const modal = document.getElementById('install-modal');
  const openBtn = document.getElementById('open-install-modal');
  const closeBtn = document.getElementById('close-install-modal');
  if (!modal || !openBtn) return;

  const openModal = () => {
    state.lastFocusedBeforeModal = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    (closeBtn || modal.querySelector('button, a'))?.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (state.lastFocusedBeforeModal instanceof HTMLElement) {
      state.lastFocusedBeforeModal.focus();
    }
  };

  openBtn.addEventListener('click', openModal);
  document.querySelectorAll('[data-open-install-modal]').forEach((el) => {
    el.addEventListener('click', openModal);
  });
  closeBtn?.addEventListener('click', closeModal);
  modal.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

function setupRevealObserver() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || typeof IntersectionObserver === 'undefined') {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function init() {
  let savedTheme = 'dark';
  let savedLang = 'es';
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
    savedLang = localStorage.getItem(LANG_STORAGE_KEY) || 'es';
  } catch {
    // Fallback to defaults
  }

  hydrateReleaseData();
  applyTheme(savedTheme);
  applyLanguage(savedLang);

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(state.lang === 'es' ? 'en' : 'es');
  });

  document.querySelectorAll('.energy-btn[data-energy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateRescueSimulator(btn.getAttribute('data-energy'));
    });
  });

  setupCopySha();
  setupInstallModal();
  setupRevealObserver();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
