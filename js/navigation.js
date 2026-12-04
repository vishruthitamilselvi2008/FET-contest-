/**
 * PetHouse — Shared Navigation & Footer System
 * Dynamically renders consistent navigation & footer with safe relative paths
 * across both root (index.html) and pages/*.html.
 */

(function () {
  const isSubPage = window.location.pathname.replace(/\\/g, '/').includes('/pages/');
  const base = isSubPage ? '../' : '';

  const navLinks = [
    { label: 'Home', href: `${base}index.html`, key: 'home' },
    { label: 'Explore Pets', href: `${base}pages/explore.html`, key: 'explore' },
    { label: 'Pet Stories', href: `${base}pages/stories.html`, key: 'stories' },
    { label: 'Pet Providers', href: `${base}pages/shop-details.html`, key: 'providers' },
    { label: 'Support Blue Cross', href: `${base}pages/donation.html`, key: 'donation' }
  ];

  function detectActiveKey() {
    const path = window.location.pathname.replace(/\\/g, '/').toLowerCase();
    if (path.endsWith('/explore.html')) return 'explore';
    if (path.endsWith('/pet-details.html')) return 'explore';
    if (path.endsWith('/stories.html')) return 'stories';
    if (path.endsWith('/shop-details.html')) return 'providers';
    if (path.endsWith('/donation.html')) return 'donation';
    if (path.endsWith('/adoption.html')) return 'adoption';
    return 'home';
  }

  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const activeKey = detectActiveKey();

    header.innerHTML = `
      <div class="container">
        <nav class="navbar" aria-label="Primary Navigation">
          <a href="${base}index.html" class="brand-logo" aria-label="PetHouse Home">
            <img src="${base}assets/icons/paw-logo.svg" alt="PetHouse emblem" width="42" height="42">
            <div class="brand-text">
              <span class="brand-name">PetHouse</span>
              <span class="brand-tagline">Every Life Deserves a Second Chance</span>
            </div>
          </a>

          <button
            class="nav-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="nav-menu-wrapper"
          >
            <span class="nav-toggle-bars" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          <div class="nav-menu-wrapper" id="nav-menu-wrapper">
            <ul class="nav-links">
              ${navLinks
                .map(
                  (item) => `
                  <li>
                    <a href="${item.href}" class="nav-link ${item.key === activeKey ? 'active' : ''}">
                      ${item.label}
                    </a>
                  </li>
                `
                )
                .join('')}
            </ul>

            <div class="nav-actions">
              <a href="${base}pages/adoption.html" class="btn btn-primary btn-sm">Adopt Now</a>
            </div>
          </div>
        </nav>
      </div>
    `;

    const toggleBtn = header.querySelector('.nav-toggle');
    const menuWrapper = header.querySelector('.nav-menu-wrapper');

    if (toggleBtn && menuWrapper) {
      toggleBtn.addEventListener('click', () => {
        const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        toggleBtn.setAttribute('aria-expanded', String(!expanded));
        menuWrapper.classList.toggle('open', !expanded);
      });

      menuWrapper.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          toggleBtn.setAttribute('aria-expanded', 'false');
          menuWrapper.classList.remove('open');
        });
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menuWrapper.classList.contains('open')) {
          toggleBtn.setAttribute('aria-expanded', 'false');
          menuWrapper.classList.remove('open');
          toggleBtn.focus();
        }
      });
    }

    window.addEventListener(
      'scroll',
      () => {
        header.classList.toggle('scrolled', window.scrollY > 18);
      },
      { passive: true }
    );
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${base}index.html" class="brand-logo">
              <img src="${base}assets/icons/paw-logo.svg" alt="PetHouse emblem" width="40" height="40">
              <div class="brand-text">
                <span class="brand-name" style="color: var(--ivory);">PetHouse</span>
                <span class="brand-tagline" style="color: rgba(247,241,231,0.72);">Every Life Deserves a Second Chance</span>
              </div>
            </a>
            <p>
              A warm, compassionate sanctuary connecting families with rescued animals and verified, ethical pet providers.
            </p>
            <p class="footer-motto">“Don't just help people find pets. Help animals find their way home.”</p>
          </div>

          <div class="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><a href="${base}pages/explore.html">All Pets</a></li>
              <li><a href="${base}pages/explore.html?category=rescued">Rescued Pets</a></li>
              <li><a href="${base}pages/explore.html?category=breed">Breed Pets</a></li>
              <li><a href="${base}pages/stories.html">Rescue Stories</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Take Action</h4>
            <ul>
              <li><a href="${base}pages/adoption.html">Adopt a Pet</a></li>
              <li><a href="${base}pages/shop-details.html">Responsible Providers</a></li>
              <li><a href="${base}pages/donation.html">Support Blue Cross</a></li>
              <li><a href="${base}index.html#mission">Our Philosophy</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Demonstration Notice</h4>
            <p class="footer-note">
              PetHouse is a frontend demonstration project. Sample pet profiles, rescue timelines, simulated donations, and prototype adoption forms are illustrative only and do not represent official shelter partnerships or live transactions.
            </p>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; 2026 PetHouse. Built with compassion for animal welfare.</span>
          <span>Every Life Deserves a Second Chance.</span>
        </div>
      </div>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
  });

  window.PetHouseNav = {
    getBasePath: () => base
  };
})();
