/**
 * PetHouse — Shared UI Utilities, Scroll Reveal, and Home Page Rendering
 */

(function () {
  function getBase() {
    return window.PetHouseNav ? window.PetHouseNav.getBasePath() : '';
  }

  function showToast(message) {
    let toast = document.getElementById('pethouse-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'pethouse-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  function createPetCard(pet, basePath) {
    const base = typeof basePath === 'string' ? basePath : getBase();
    const isRescued = pet.category === 'rescued';
    const categoryBadge = isRescued
      ? '<span class="badge badge-rescued">Rescued Pet</span>'
      : '<span class="badge badge-breed">Breed Pet</span>';

    const statusBadge = isRescued
      ? `<span class="badge badge-available">${pet.availability}</span>`
      : `<span class="badge badge-verified">${pet.price}</span>`;

    const summaryText = isRescued
      ? pet.rescueStoryShort
      : `${pet.personality.slice(0, 3).join(' · ')} — raised with verified care.`;

    return `
      <article class="pet-card reveal">
        <a href="${base}pages/pet-details.html?id=${encodeURIComponent(pet.id)}" class="pet-card-media" aria-label="View profile for ${pet.name}">
          <img src="${base}${pet.image}" alt="${pet.name}, ${pet.breed}" loading="lazy">
          <div class="pet-card-badges">
            ${categoryBadge}
            ${statusBadge}
          </div>
        </a>
        <div class="pet-card-body">
          <div class="pet-card-top">
            <h3 class="pet-card-name">${pet.name}</h3>
            <span class="pet-card-price">${isRescued ? 'Adoption' : pet.price}</span>
          </div>
          <p class="pet-card-meta">${pet.breed} &bull; ${pet.age} &bull; ${pet.gender}</p>
          <p class="pet-card-desc">${summaryText}</p>
          <div class="pet-card-footer">
            <span class="pet-card-location">${pet.city}</span>
            <a href="${base}pages/pet-details.html?id=${encodeURIComponent(pet.id)}" class="btn btn-outline btn-sm">
              Meet ${pet.name}
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderHomeSections() {
    const featuredContainer = document.getElementById('featured-pets-grid');
    const storyPreviewContainer = document.getElementById('home-story-previews');
    if (!window.PetHouseData) return;

    const base = getBase();

    if (featuredContainer) {
      const featuredIds = ['asha', 'bruno', 'nori', 'milo'];
      const featuredPets = featuredIds
        .map((id) => window.PetHouseData.pets.find((p) => p.id === id))
        .filter(Boolean);

      featuredContainer.innerHTML = featuredPets.map((pet) => createPetCard(pet, base)).join('');
    }

    if (storyPreviewContainer) {
      const stories = window.PetHouseData.stories.slice(0, 3);
      storyPreviewContainer.innerHTML = stories
        .map(
          (story) => `
          <article class="story-preview-card reveal">
            <div class="story-preview-images">
              <div class="story-thumb">
                <img src="${base}${story.afterImage}" alt="${story.petName} after recovery" loading="lazy">
                <span class="story-pill">${story.adoptionStatus}</span>
              </div>
            </div>
            <div class="story-preview-body">
              <span class="story-demo-tag">${story.disclaimerLabel}</span>
              <h3>${story.petName}: ${story.subtitle}</h3>
              <p>${story.summary}</p>
              <a href="${base}pages/stories.html#${story.id}" class="story-read-link">
                Read ${story.petName}'s journey &rarr;
              </a>
            </div>
          </article>
        `
        )
        .join('');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHomeSections();
    initScrollReveal();
  });

  window.PetHouseUI = {
    showToast,
    initScrollReveal,
    createPetCard
  };
})();
