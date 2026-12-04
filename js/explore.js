/**
 * PetHouse — Explore Pets Page Logic
 * Handles category tabs and filtering by breed, age group, and location.
 */

(function () {
  if (!window.PetHouseData) return;

  const pets = window.PetHouseData.pets;
  const providers = window.PetHouseData.providers;

  const state = {
    category: 'all',
    breed: 'all',
    age: 'all',
    location: 'all'
  };

  function getBase() {
    return window.PetHouseNav ? window.PetHouseNav.getBasePath() : '../';
  }

  function populateFilterOptions() {
    const breedSelect = document.getElementById('filter-breed');
    const locationSelect = document.getElementById('filter-location');
    if (!breedSelect || !locationSelect) return;

    const breeds = Array.from(new Set(pets.map((p) => p.breed))).sort();
    const cities = Array.from(new Set(pets.map((p) => p.city))).sort();

    breeds.forEach((breed) => {
      const opt = document.createElement('option');
      opt.value = breed;
      opt.textContent = breed;
      breedSelect.appendChild(opt);
    });

    cities.forEach((city) => {
      const opt = document.createElement('option');
      opt.value = city;
      opt.textContent = city;
      locationSelect.appendChild(opt);
    });
  }

  function applyQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category');
    if (catParam === 'breed' || catParam === 'rescued') {
      state.category = catParam;
    }

    const categorySelect = document.getElementById('filter-category');
    if (categorySelect) {
      categorySelect.value = state.category;
    }

    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.category === state.category);
    });
  }

  function getFilteredPets() {
    return pets.filter((pet) => {
      if (state.category !== 'all' && pet.category !== state.category) return false;
      if (state.breed !== 'all' && pet.breed !== state.breed) return false;
      if (state.age !== 'all' && pet.ageGroup !== state.age) return false;
      if (state.location !== 'all' && pet.city !== state.location) return false;
      return true;
    });
  }

  function renderBreedCard(pet) {
    const base = getBase();
    const provider = providers.find((pr) => pr.id === pet.providerId);
    const providerName = provider ? provider.name : 'Verified Provider';

    return `
      <article class="pet-card">
        <a href="${base}pages/pet-details.html?id=${encodeURIComponent(pet.id)}" class="pet-card-media">
          <img src="${base}${pet.image}" alt="${pet.name} — ${pet.breed}" loading="lazy">
          <div class="pet-card-badges">
            <span class="badge badge-breed">Breed Pet</span>
            <span class="badge badge-verified">${pet.price}</span>
          </div>
        </a>
        <div class="pet-card-body">
          <div class="pet-card-top">
            <h3 class="pet-card-name">${pet.name}</h3>
            <span class="pet-card-price">${pet.price}</span>
          </div>
          <p class="pet-card-meta">${pet.breed} &bull; ${pet.age} &bull; ${pet.gender}</p>
          <p class="pet-card-desc">
            <strong>Provider:</strong>
            <a href="${base}pages/shop-details.html?provider=${encodeURIComponent(pet.providerId)}" style="text-decoration: underline;">
              ${providerName}
            </a>
          </p>
          <div class="pet-card-footer">
            <span class="pet-card-location">${pet.location}</span>
            <a href="${base}pages/pet-details.html?id=${encodeURIComponent(pet.id)}" class="btn btn-outline btn-sm">
              View Details
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderRescuedCard(pet) {
    const base = getBase();

    return `
      <article class="pet-card">
        <a href="${base}pages/pet-details.html?id=${encodeURIComponent(pet.id)}" class="pet-card-media">
          <img src="${base}${pet.image}" alt="${pet.name} — ${pet.breed}" loading="lazy">
          <div class="pet-card-badges">
            <span class="badge badge-rescued">Rescued Pet</span>
            <span class="badge badge-available">${pet.availability}</span>
          </div>
        </a>
        <div class="pet-card-body">
          <div class="pet-card-top">
            <h3 class="pet-card-name">${pet.name}</h3>
            <span class="pet-card-price">${pet.availability}</span>
          </div>
          <p class="pet-card-meta">${pet.breed} &bull; Est. ${pet.age} &bull; ${pet.gender}</p>
          <p class="pet-card-desc">${pet.rescueStoryShort}</p>
          <div class="pet-card-footer">
            <span class="pet-card-location">${pet.location}</span>
            <a href="${base}pages/pet-details.html?id=${encodeURIComponent(pet.id)}" class="btn btn-secondary btn-sm">
              Read &amp; Adopt
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderResults() {
    const filtered = getFilteredPets();
    const rescuedPets = filtered.filter((p) => p.category === 'rescued');
    const breedPets = filtered.filter((p) => p.category === 'breed');

    const rescuedSection = document.getElementById('rescued-section');
    const breedSection = document.getElementById('breed-section');
    const rescuedGrid = document.getElementById('rescued-pets-grid');
    const breedGrid = document.getElementById('breed-pets-grid');
    const emptyState = document.getElementById('explore-empty-state');
    const resultsCount = document.getElementById('results-count');

    if (resultsCount) {
      resultsCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'companion' : 'companions'}`;
    }

    if (filtered.length === 0) {
      if (rescuedSection) rescuedSection.classList.add('hidden');
      if (breedSection) breedSection.classList.add('hidden');
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    if (rescuedSection && rescuedGrid) {
      if (rescuedPets.length > 0) {
        rescuedSection.classList.remove('hidden');
        rescuedGrid.innerHTML = rescuedPets.map(renderRescuedCard).join('');
      } else {
        rescuedSection.classList.add('hidden');
      }
    }

    if (breedSection && breedGrid) {
      if (breedPets.length > 0) {
        breedSection.classList.remove('hidden');
        breedGrid.innerHTML = breedPets.map(renderBreedCard).join('');
      } else {
        breedSection.classList.add('hidden');
      }
    }
  }

  function bindEvents() {
    const categorySelect = document.getElementById('filter-category');
    const breedSelect = document.getElementById('filter-breed');
    const ageSelect = document.getElementById('filter-age');
    const locationSelect = document.getElementById('filter-location');
    const resetBtn = document.getElementById('reset-filters-btn');
    const emptyResetBtn = document.getElementById('empty-reset-btn');
    const tabs = document.querySelectorAll('.filter-tab');

    function setCategory(cat) {
      state.category = cat;
      if (categorySelect) categorySelect.value = cat;
      tabs.forEach((t) => t.classList.toggle('active', t.dataset.category === cat));
      renderResults();
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => setCategory(tab.dataset.category));
    });

    if (categorySelect) {
      categorySelect.addEventListener('change', (e) => setCategory(e.target.value));
    }

    if (breedSelect) {
      breedSelect.addEventListener('change', (e) => {
        state.breed = e.target.value;
        renderResults();
      });
    }

    if (ageSelect) {
      ageSelect.addEventListener('change', (e) => {
        state.age = e.target.value;
        renderResults();
      });
    }

    if (locationSelect) {
      locationSelect.addEventListener('change', (e) => {
        state.location = e.target.value;
        renderResults();
      });
    }

    function resetAll() {
      state.category = 'all';
      state.breed = 'all';
      state.age = 'all';
      state.location = 'all';

      if (categorySelect) categorySelect.value = 'all';
      if (breedSelect) breedSelect.value = 'all';
      if (ageSelect) ageSelect.value = 'all';
      if (locationSelect) locationSelect.value = 'all';

      tabs.forEach((t) => t.classList.toggle('active', t.dataset.category === 'all'));
      renderResults();
    }

    if (resetBtn) resetBtn.addEventListener('click', resetAll);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAll);
  }

  document.addEventListener('DOMContentLoaded', () => {
    populateFilterOptions();
    applyQueryParams();
    bindEvents();
    renderResults();
  });
})();
