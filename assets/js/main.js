/**
 * SMARTHUB - Global Main JavaScript
 * Handles Theme, Real-time Search, Mobile Navigation, Toasts, and UI Helpers.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initGlobalSearch();
  initNewsletter();
  trackCurrentTool();
  initLanguageSwitcher();
  initPWA();
});

/* ===================================================================
   Path Resolver Helpers
=================================================================== */
function isSubPage() {
  return window.location.pathname.includes('/tools/');
}

function getBaseUrl() {
  return isSubPage() ? '../' : './';
}

function getToolUrl(toolId) {
  return isSubPage() ? `${toolId}.html` : `tools/${toolId}.html`;
}

/* ===================================================================
   Theme Management (Light / Dark Mode)
=================================================================== */
function initTheme() {
  const savedTheme = localStorage.getItem('smarthub_theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  applyTheme(currentTheme);

  const toggleBtns = document.querySelectorAll('.theme-toggle');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(activeTheme);
      localStorage.setItem('smarthub_theme', activeTheme);
      showToast(`Switched to ${activeTheme} mode`, 'info');
    });
  });
}

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  updateThemeIcons(theme === 'dark');
}

function updateThemeIcons(isDark) {
  const toggleBtns = document.querySelectorAll('.theme-toggle');
  toggleBtns.forEach(btn => {
    btn.innerHTML = isDark
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  });
}

/* ===================================================================
   Mobile Navigation Drawer
=================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!toggleBtn || !navMenu) return;

  const toggleMenu = (open) => {
    const isOpen = open !== undefined ? open : !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', isOpen);
    document.body.classList.toggle('mobile-menu-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    toggleBtn.setAttribute('aria-expanded', isOpen);
    toggleBtn.innerHTML = isOpen
      ? `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
      : `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
  };

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Mobile dropdown toggles
  const navDropdowns = document.querySelectorAll('.nav-dropdown');
  navDropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector('.nav-link');
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          e.stopPropagation();
          dropdown.classList.toggle('active');
        }
      });
    }
  });

  // Close menu when clicking any nav link (except category dropdown toggle)
  navMenu.querySelectorAll('a:not(.nav-dropdown > .nav-link)').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        toggleMenu(false);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && navMenu.classList.contains('open')) {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        toggleMenu(false);
      }
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('open')) {
      toggleMenu(false);
    }
  });
}

/* ===================================================================
   Live Instant Search
=================================================================== */
function initGlobalSearch() {
  const searchInput = document.getElementById('global-search-input');
  const searchDropdown = document.getElementById('search-dropdown');
  const searchClear = document.getElementById('search-clear');

  if (!searchInput) return;

  // Keyboard shortcut Ctrl+K or / to focus search
  document.addEventListener('keydown', (e) => {
    if ((e.key === '/' || (e.ctrlKey && e.key.toLowerCase() === 'k')) && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (e.key === 'Escape' && searchDropdown) {
      searchDropdown.style.display = 'none';
      searchInput.blur();
    }
  });

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    
    if (searchClear) {
      searchClear.style.display = query.length > 0 ? 'block' : 'none';
    }

    if (!searchDropdown) return;

    if (query.length < 1) {
      searchDropdown.style.display = 'none';
      searchDropdown.innerHTML = '';
      return;
    }

    if (typeof SMARTHUB_TOOLS === 'undefined') return;

    // Smart Relevance Scoring
    const scoredTools = [];
    SMARTHUB_TOOLS.forEach(tool => {
      const q = query.toLowerCase();
      const words = q.split(/\s+/).filter(Boolean);
      const name = tool.name.toLowerCase();
      const cat = (tool.categoryName || '').toLowerCase();
      const desc = (tool.desc || '').toLowerCase();
      const keywords = (tool.keywords || []).map(k => k.toLowerCase());

      let score = 0;
      let matchedKeyword = '';

      // 1. Exact full name match
      if (name === q) score += 3000;
      // 2. Name starts with query
      else if (name.startsWith(q)) score += 1800;
      // 3. Any word in name starts with query
      else if (name.split(/\s+/).some(w => w.startsWith(q))) score += 1200;
      // 4. Name contains query
      else if (name.includes(q)) score += 600;

      // 5. Keywords match
      for (const kw of keywords) {
        if (kw === q) {
          score += 1500;
          if (!matchedKeyword) matchedKeyword = kw;
        } else if (kw.startsWith(q)) {
          score += 1000;
          if (!matchedKeyword) matchedKeyword = kw;
        } else if (kw.split(/\s+/).some(w => w.startsWith(q))) {
          score += 750;
          if (!matchedKeyword) matchedKeyword = kw;
        } else if (kw.includes(q)) {
          score += 400;
          if (!matchedKeyword) matchedKeyword = kw;
        }
      }

      // 6. Category match
      if (cat === q) score += 900;
      else if (cat.startsWith(q)) score += 700;
      else if (cat.split(/\s+/).some(w => w.startsWith(q))) score += 500;
      else if (cat.includes(q)) score += 250;

      // 7. Description match
      if (desc.split(/\s+/).some(w => w.startsWith(q))) score += 150;
      else if (desc.includes(q)) score += 80;

      // 8. Multi-word match bonus
      if (words.length > 1) {
        const full = `${name} ${cat} ${keywords.join(' ')} ${desc}`;
        if (words.every(w => full.includes(w))) score += 500;
      }

      if (tool.popular) score += 20;
      if (tool.trending) score += 15;

      if (score > 0) {
        scoredTools.push({ ...tool, score, matchedKeyword });
      }
    });

    scoredTools.sort((a, b) => b.score - a.score);
    renderSearchResults(scoredTools, query, searchDropdown);
  });

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchClear.style.display = 'none';
      if (searchDropdown) {
        searchDropdown.style.display = 'none';
      }
      searchInput.focus();
    });
  }

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container') && searchDropdown) {
      searchDropdown.style.display = 'none';
    }
  });
}

function renderSearchResults(results, query, container) {
  if (results.length === 0) {
    container.innerHTML = `
      <div style="padding: 1.5rem; text-align: center; color: var(--text-muted); font-size: 0.9375rem;">
        No tools found matching "<strong>${escapeHtml(query)}</strong>". Try searching for <em>tractor, bigha, PDF, image, calculator</em>.
      </div>
    `;
    container.style.display = 'block';
    return;
  }

  const itemsHtml = results.slice(0, 8).map(tool => `
    <a href="${getToolUrl(tool.id)}" class="search-result-item">
      <div class="search-result-icon">${tool.icon}</div>
      <div class="search-result-info" style="flex:1;">
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.15rem;">
          <h4 style="margin:0;">${highlightMatch(tool.name, query)}</h4>
          <span class="badge ${tool.category === 'agriculture' ? 'badge-warning' : 'badge-primary'}" style="font-size:0.65rem;">${tool.categoryName}</span>
          ${tool.matchedKeyword ? `<span style="font-size:0.68rem; color:var(--text-muted); background:var(--bg-surface-alt); border:1px solid var(--border-color); padding:1px 5px; border-radius:4px;">🏷️ ${escapeHtml(tool.matchedKeyword)}</span>` : ''}
        </div>
        <p style="margin:0; font-size:0.8125rem; color:var(--text-muted); line-height:1.4;">${highlightMatch(tool.desc, query)}</p>
      </div>
    </a>
  `).join('');

  container.innerHTML = `
    <div style="padding:0.5rem 1rem; background:var(--bg-surface-alt); border-bottom:1px solid var(--border-color); font-size:0.75rem; color:var(--text-muted); display:flex; justify-content:space-between; align-items:center;">
      <span>Found <strong>${results.length}</strong> matching tools</span>
      <span style="font-size:0.7rem;">Top results by relevance</span>
    </div>
    ${itemsHtml}
  `;

  container.style.display = 'block';
}

function highlightMatch(text, query) {
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return escapeHtml(text);
  const before = text.substring(0, index);
  const match = text.substring(index, index + query.length);
  const after = text.substring(index + query.length);
  return `${escapeHtml(before)}<strong style="color:var(--primary);">${escapeHtml(match)}</strong>${escapeHtml(after)}`;
}

function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag] || tag));
}

/* ===================================================================
   Toast System
=================================================================== */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let iconSvg = '';
  if (type === 'success') {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
  } else if (type === 'error') {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
  } else {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  }

  toast.innerHTML = `
    ${iconSvg}
    <div style="flex-grow:1;">${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px) scale(0.95)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* ===================================================================
   Copy to Clipboard Utility
=================================================================== */
function copyToClipboard(text, btnElement = null) {
  if (!text) {
    showToast('Nothing to copy', 'error');
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied to clipboard!', 'success');
    if (btnElement) {
      const originalHTML = btnElement.innerHTML;
      btnElement.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Copied!`;
      btnElement.classList.add('btn-success');
      setTimeout(() => {
        btnElement.innerHTML = originalHTML;
        btnElement.classList.remove('btn-success');
      }, 2000);
    }
  }).catch(() => {
    // Fallback for older browsers
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast('Copied to clipboard!', 'success');
    } catch (err) {
      showToast('Failed to copy text', 'error');
    }
    document.body.removeChild(tempInput);
  });
}

/* ===================================================================
   Newsletter Form
=================================================================== */
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('.newsletter-input');
    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    showToast('🎉 Thank you for subscribing to SmartHub updates!', 'success');
    input.value = '';
  });
}

/* ===================================================================
   User Experience (UX): Favorites, Recents, Rating & Share
=================================================================== */
function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem('smarthub_favorites')) || [];
  } catch (e) {
    return [];
  }
}

function isFavorite(toolId) {
  return getFavorites().includes(toolId);
}

function toggleFavorite(toolId, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  let favs = getFavorites();
  const index = favs.indexOf(toolId);
  let isFav = false;
  if (index > -1) {
    favs.splice(index, 1);
    showToast('Removed from favorites', 'info');
  } else {
    favs.push(toolId);
    isFav = true;
    showToast('Saved to favorites! ⭐', 'success');
  }
  localStorage.setItem('smarthub_favorites', JSON.stringify(favs));
  updateFavoriteButtons(toolId, isFav);
  if (typeof renderFavoritesSection === 'function') {
    renderFavoritesSection();
  }
  return isFav;
}

function updateFavoriteButtons(toolId, isFav) {
  document.querySelectorAll(`.favorite-btn[data-tool-id="${toolId}"]`).forEach(btn => {
    btn.classList.toggle('active', isFav);
    btn.setAttribute('aria-label', isFav ? 'Remove from favorites' : 'Add to favorites');
    btn.innerHTML = isFav 
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="#eab308" stroke="#eab308" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  });
}

function trackCurrentTool() {
  const currentPath = window.location.pathname;
  const match = currentPath.match(/([a-z0-9-]+)\.html$/i);
  if (!match) return;
  const toolId = match[1];
  const ignored = ['index', 'tools', 'about', 'contact', 'privacy-policy', 'terms', 'disclaimer'];
  if (ignored.includes(toolId)) return;

  try {
    let recent = JSON.parse(localStorage.getItem('smarthub_recent_tools')) || [];
    recent = recent.filter(id => id !== toolId);
    recent.unshift(toolId);
    if (recent.length > 8) recent = recent.slice(0, 8);
    localStorage.setItem('smarthub_recent_tools', JSON.stringify(recent));
  } catch (e) {}
}

function getRecentTools() {
  try {
    return JSON.parse(localStorage.getItem('smarthub_recent_tools')) || [];
  } catch (e) {
    return [];
  }
}

function shareTool(toolName, url = window.location.href) {
  if (navigator.share) {
    navigator.share({
      title: `${toolName} - Free Online Tool on SmartHub`,
      text: `Use ${toolName} for free in your browser with 100% privacy!`,
      url: url
    }).catch(() => {});
  } else {
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent('Check out this free tool: ' + toolName + ' - ' + url)}`;
    window.open(whatsappUrl, '_blank');
  }
}

function initToolRating(toolId) {
  const ratingBox = document.querySelector('.tool-rating-box');
  if (!ratingBox) return;

  const savedRating = localStorage.getItem(`smarthub_rating_${toolId}`);
  const starsContainer = ratingBox.querySelector('.rating-stars');
  const countEl = ratingBox.querySelector('.rating-count');

  if (savedRating) {
    highlightStars(savedRating);
    if (countEl) countEl.textContent = `Your rating: ${savedRating} / 5 ⭐`;
  } else {
    if (countEl) countEl.textContent = 'Click stars to rate (Saved on device)';
  }

  if (starsContainer) {
    starsContainer.querySelectorAll('.star-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.value;
        localStorage.setItem(`smarthub_rating_${toolId}`, val);
        highlightStars(val);
        showToast(`Rated ${val}/5! Thank you for your feedback 🙏`, 'success');
        if (countEl) countEl.textContent = `Your rating: ${val} / 5 ⭐`;
      });
      btn.addEventListener('mouseenter', () => highlightStars(btn.dataset.value));
      btn.addEventListener('mouseleave', () => {
        const cur = localStorage.getItem(`smarthub_rating_${toolId}`) || 0;
        highlightStars(cur);
      });
    });
  }

  function highlightStars(val) {
    if (!starsContainer) return;
    starsContainer.querySelectorAll('.star-btn').forEach(btn => {
      const active = parseInt(btn.dataset.value) <= parseInt(val);
      btn.classList.toggle('active', active);
    });
  }
}

/* ===================================================================
   Progressive Web App (PWA) & Offline Mobile Installation
=================================================================== */
let deferredInstallPrompt = null;

function updateAppNow() {
  if (typeof showToast === 'function') {
    showToast('Clearing cache & updating SmartHub... 🔄', 'info');
  }
  if ('caches' in window) {
    caches.keys().then((names) => {
      return Promise.all(names.map((name) => caches.delete(name)));
    }).then(() => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then((regs) => {
          for (let reg of regs) {
            reg.update();
            if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      }
      setTimeout(() => {
        window.location.reload(true);
      }, 500);
    });
  } else {
    window.location.reload(true);
  }
}

function initPWA() {
  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js?v=5').then((reg) => {
        if (reg) {
          reg.update();
          if (reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed') {
                  newWorker.postMessage({ type: 'SKIP_WAITING' });
                  if (typeof showToast === 'function') {
                    showToast('SmartHub Mobile App updated! Refreshing... 🚀', 'success');
                  }
                }
              });
            }
          });
        }
      }).catch(() => {});
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    showPWAInstallBanner();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    hidePWAInstallBanner();
    showToast('SmartHub App installed successfully! 📱', 'success');
  });
}

function showPWAInstallBanner() {
  if (localStorage.getItem('smarthub_pwa_dismissed')) return;
  let banner = document.getElementById('pwa-install-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'pwa-install-banner';
    banner.style.cssText = 'position:fixed; top:68px; left:50%; transform:translateX(-50%); z-index:99998; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:9999px; padding:0.4rem 0.9rem; box-shadow:0 8px 24px rgba(0,0,0,0.18); display:flex; align-items:center; gap:0.6rem; max-width:92vw;';
    banner.innerHTML = `
      <div style="display:flex; align-items:center; gap:0.35rem; font-size:0.8125rem; font-weight:600; color:var(--text-main); white-space:nowrap;">
        <span>📱 Install SmartHub App</span>
        <span style="font-size:0.75rem; color:var(--text-muted);">(No Login)</span>
      </div>
      <button id="btn-pwa-install" class="btn btn-sm btn-primary" style="padding:0.25rem 0.65rem; font-size:0.75rem; border-radius:9999px;">Install</button>
      <button id="btn-pwa-close" style="background:none; border:none; color:var(--text-muted); font-size:16px; cursor:pointer; padding:0 4px;" title="Dismiss">✕</button>
    `;
    document.body.appendChild(banner);

    document.getElementById('btn-pwa-install').addEventListener('click', () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.then((choiceResult) => {
          if (choiceResult.outcome === 'accepted') {
            hidePWAInstallBanner();
          }
          deferredInstallPrompt = null;
        });
      }
    });

    document.getElementById('btn-pwa-close').addEventListener('click', () => {
      localStorage.setItem('smarthub_pwa_dismissed', '1');
      hidePWAInstallBanner();
    });
  }
  banner.style.display = 'flex';
}

function hidePWAInstallBanner() {
  const banner = document.getElementById('pwa-install-banner');
  if (banner) banner.style.display = 'none';
}

/* ===================================================================
   Universal Client-Side File Downloader (Excel CSV / Text / Reports)
=================================================================== */
function downloadCSV(filename, rows) {
  const csvContent = '\uFEFF' + rows.map(r => r.map(c => `"${String(c === undefined || c === null ? '' : c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename.endsWith('.csv') ? filename : filename + '.csv');
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (typeof showToast === 'function') {
    showToast('File downloaded successfully! 📊', 'success');
  }
}

/* ===================================================================
   Universal WhatsApp Sharing & Multilingual System (EN / HI / GU)
=================================================================== */
function shareOnWhatsApp(text) {
  const url = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(text);
  window.open(url, '_blank');
}

const I18N_TRANSLATIONS = {
  hi: {
    'Home': 'होम',
    'All Tools': 'सभी टूल्स',
    'Categories ▾': 'श्रेणियां ▾',
    'About Us': 'हमारे बारे में',
    'Contact': 'संपर्क',
    'Contact Support': 'सपोर्ट संपर्क',
    'Privacy Policy': 'प्राइवेसी पॉलिसी',
    'Terms & Conditions': 'नियम व शर्तें',
    'Disclaimer': 'अस्वीकरण',
    'Sitemap': 'साइटमैप',
    'Tool Categories': 'टूल्स श्रेणियां',
    'Popular Tools': 'लोकप्रिय टूल्स',
    'Company & Legal': 'कंपनी व नियम',
    'Search 53+ tools (e.g. tractor, bigha, image, pdf)...': '53+ टूल्स खोजें (जैसे: ट्रैक्टर, बीघा, फोटो, पीडीएफ)...',
    'Popular Searches:': 'लोकप्रिय खोजें:',
    'All Your Online Tools in One Smart Place': 'आपके सभी ऑनलाइन टूल्स, एक स्मार्ट जगह पर',
    'Free, Fast & Easy Online Tools for Everyone. Transform images, convert PDFs, run financial calculations, generate QR codes, and format code—all right inside your browser.': 'सभी के लिए 100% फ्री, सुरक्षित और तेज़ टूल्स। फोटो एडिट करें, पीडीएफ बदलें, ट्रैक्टर व बीघा नापें, बिल बनाएं और कोड फॉर्मेट करें—सीधे अपने ब्राउज़र में।',
    'Everything You Need, All in One Smart Place. 100% free, browser-processed, privacy-first online tools for everyone.': 'सभी के लिए 100% फ्री, सुरक्षित और प्राइवेट टूल्स। सब कुछ एक ही स्मार्ट जगह पर।',
    '100% Free & Private Browser Processing': '100% फ्री व सुरक्षित ब्राउज़र प्रोसेसिंग',
    'Farmer Tools': 'किसान टूल्स',
    'AI Tools': 'एआई टूल्स',
    'Image Tools': 'इमेज टूल्स',
    'PDF Tools': 'पीडीएफ टूल्स',
    'Calculators': 'कैलकुलेटर',
    'QR Code Tools': 'क्यूआर कोड टूल्स',
    'Text Tools': 'टेक्स्ट टूल्स',
    'Developer Tools': 'डेवलपर टूल्स',
    'Unit Converters': 'यूनिट कनवर्टर',
    'Other Utilities': 'अन्य उपयोगिताएं',
    'Starred Tools': 'पसंदीदा टूल्स (Starred)',
    'Recently Used Tools': 'हाल ही में इस्तेमाल किए गए टूल्स',
    'Explore All 53+ Tools': 'सभी 53+ टूल्स देखें',
    'Open Tool': 'टूल खोलें',
    'Direct Support Channels': 'सीधे सहायता चैनल',
    'Phone & WhatsApp Support': 'फोन व व्हाट्सएप सहायता',
    'Chat on WhatsApp': 'व्हाट्सएप पर बात करें',
    'Call Now': 'कॉल करें',
    'Email Support': 'ईमेल सहायता',
    'Platform Availability': 'प्लेटफ़ॉर्म उपलब्धता',
    'Data Privacy Guaranteed': 'डेटा प्राइवेसी की पूरी गारंटी'
  },
  gu: {
    'Home': 'હોમ',
    'All Tools': 'બધા સાધનો',
    'Categories ▾': 'કેટેગરીઝ ▾',
    'About Us': 'અમારા વિશે',
    'Contact': 'સંપર્ક',
    'Contact Support': 'સપોર્ટ સંપર્ક',
    'Privacy Policy': 'પ્રાઇવસી પોલિસી',
    'Terms & Conditions': 'નિયમો અને શરતો',
    'Disclaimer': 'ડિસ્ક્લેમર',
    'Sitemap': 'સાઇટમેપ',
    'Tool Categories': 'સાધનો કેટેગરીઝ',
    'Popular Tools': 'પ્રખ્યાત સાધનો',
    'Company & Legal': 'કંપની અને કાયદાકીય',
    'Search 53+ tools (e.g. tractor, bigha, image, pdf)...': '53+ સાધનો શોધો (જેમ કે: ટ્રેક્ટર, વીઘા, ફોટો, પીડીએફ)...',
    'Popular Searches:': 'પ્રખ્યાત શોધો:',
    'All Your Online Tools in One Smart Place': 'તમારા બધા ઓનલાઇન સાધનો, એક સ્માર્ટ જગ્યાએ',
    'Free, Fast & Easy Online Tools for Everyone. Transform images, convert PDFs, run financial calculations, generate QR codes, and format code—all right inside your browser.': 'બધા માટે 100% મફત, ઝડપી અને સુરક્ષિત સાધનો. ફોટા સંપાદિત કરો, પીડીએફ બદલો, ટ્રેક્ટર-વીઘા ગણો, બિલ બનાવો—સીધા બ્રાઉઝરમાં.',
    'Everything You Need, All in One Smart Place. 100% free, browser-processed, privacy-first online tools for everyone.': 'બધા માટે 100% મફત, સુરક્ષિત અને પ્રાઇવેટ સાધનો. બધું એક જ સ્માર્ટ જગ્યાએ.',
    '100% Free & Private Browser Processing': '100% મફત અને સુરક્ષિત બ્રાઉઝર પ્રોસેસિંગ',
    'Farmer Tools': 'ખેડૂત સાધનો',
    'AI Tools': 'AI સાધનો',
    'Image Tools': 'ફોટો સાધનો',
    'PDF Tools': 'પીડીએફ સાધનો',
    'Calculators': 'ગણતરી સાધનો',
    'QR Code Tools': 'QR કોડ સાધનો',
    'Text Tools': 'ટેક્સ્ટ સાધનો',
    'Developer Tools': 'ડેવલપર સાધનો',
    'Unit Converters': 'એકમ કન્વર્ટર',
    'Other Utilities': 'અન્ય ઉપયોગી સાધનો',
    'Starred Tools': 'મનપસંદ સાધનો (Starred)',
    'Recently Used Tools': 'તાજેતરમાં વપરાયેલ સાધનો',
    'Explore All 53+ Tools': 'બધા 53+ સાધનો જુઓ',
    'Open Tool': 'સાધન ખોલો',
    'Direct Support Channels': 'સીધા સપોર્ટ માધ્યમો',
    'Phone & WhatsApp Support': 'ફોન અને WhatsApp સપોર્ટ',
    'Chat on WhatsApp': 'WhatsApp પર વાત કરો',
    'Call Now': 'કૉલ કરો',
    'Email Support': 'ઈમેલ સપોર્ટ',
    'Platform Availability': 'પ્લેટફોર્મ ઉપલબ્ધતા',
    'Data Privacy Guaranteed': 'ડેટા પ્રાઇવસીની સંપૂર્ણ ખાતરી'
  }
};

function getSmartHubLanguage() {
  return localStorage.getItem('smarthub_lang') || 'en';
}

function setSmartHubLanguage(lang) {
  localStorage.setItem('smarthub_lang', lang);
  if (lang === 'en') {
    window.location.reload();
  } else {
    applySmartHubLanguage(lang);
    if (typeof showToast === 'function') {
      showToast(lang === 'hi' ? 'भाषा हिन्दी में बदल दी गई है 🇮🇳' : 'ભાષા ગુજરાતીમાં બદલાઈ ગઈ છે 🇮🇳', 'success');
    }
  }
}

function applySmartHubLanguage(lang) {
  if (!lang || lang === 'en') return;
  const dict = I18N_TRANSLATIONS[lang];
  if (!dict) return;

  const selectors = document.querySelectorAll('.lang-selector, #lang-select');
  selectors.forEach(s => { if (s) s.value = lang; });

  const searchInput = document.getElementById('search-input');
  if (searchInput && dict['Search 53+ tools (e.g. tractor, bigha, image, pdf)...']) {
    searchInput.placeholder = dict['Search 53+ tools (e.g. tractor, bigha, image, pdf)...'];
  }

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while (node = walker.nextNode()) {
    const parent = node.parentElement;
    if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE' || parent.tagName === 'TEXTAREA' || parent.tagName === 'CODE')) {
      continue;
    }
    const txt = node.nodeValue.trim();
    if (dict[txt]) {
      node.nodeValue = node.nodeValue.replace(txt, dict[txt]);
    }
  }

  document.querySelectorAll('.nav-link, .dropdown-item span, .footer-col h4, .footer-links a, .hero-title, .hero-desc, .category-card-title, .tool-card-category').forEach(el => {
    const t = el.textContent.trim();
    if (dict[t]) el.textContent = dict[t];
  });
}

function initLanguageSwitcher() {
  const selectors = document.querySelectorAll('.lang-selector, #lang-select');
  const savedLang = getSmartHubLanguage();
  selectors.forEach(s => {
    s.value = savedLang;
    s.addEventListener('change', (e) => {
      setSmartHubLanguage(e.target.value);
    });
  });

  if (savedLang !== 'en') {
    applySmartHubLanguage(savedLang);
  }
}

// Global exports
window.showToast = showToast;
window.downloadCSV = downloadCSV;
window.shareOnWhatsApp = shareOnWhatsApp;
window.copyToClipboard = copyToClipboard;
window.getToolUrl = getToolUrl;
window.getFavorites = getFavorites;
window.isFavorite = isFavorite;
window.toggleFavorite = toggleFavorite;
window.updateFavoriteButtons = updateFavoriteButtons;
window.trackCurrentTool = trackCurrentTool;
window.getRecentTools = getRecentTools;
window.shareTool = shareTool;
window.initToolRating = initToolRating;
window.getSmartHubLanguage = getSmartHubLanguage;
window.setSmartHubLanguage = setSmartHubLanguage;
window.applySmartHubLanguage = applySmartHubLanguage;
window.updateAppNow = updateAppNow;
