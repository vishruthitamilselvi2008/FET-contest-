/**
 * PetHouse — Responsible Pet Providers Page Logic
 * Displays verified sample provider profiles, contact details, available pets,
 * pricing transparency, and health/vaccination records.
 */

(function () {
  if (!window.PetHouseData) return;

  function getBase() {
    return window.PetHouseNav ? window.PetHouseNav.getBasePath() : '../';
  }

  function renderProviders() {
    const container = document.getElementById('providers-list');
    if (!container) return;

    const base = getBase();
    const params = new URLSearchParams(window.location.search);
    const highlightedId = params.get('provider');

    const providers = window.PetHouseData.providers;
    const pets = window.PetHouseData.pets;

    container.innerHTML = providers
      .map((provider) => {
        const providerPets = pets.filter((p) => p.providerId === provider.id);
        const isHighlighted = highlightedId === provider.id;

        return `
          <article class="provider-card ${isHighlighted ? 'highlighted' : ''}" id="provider-${provider.id}">
            <div class="provider-header">
              <div>
                <span class="badge badge-breed">Responsible Pet Provider (Sample)</span>
                <h2>${provider.name}</h2>
                <p>${provider.philosophy}</p>
                <p style="margin-top: 0.65rem; font-size: 0.88rem; color: var(--terracotta-dark);">
                  ${provider.verificationNote}
                </p>
              </div>

              <div class="provider-contact-box">
                <h3>Provider Contact Details</h3>
                <div class="provider-contact-line"><strong>Location:</strong> ${provider.location}</div>
                <div class="provider-contact-line"><strong>Phone:</strong> ${provider.phone}</div>
                <div class="provider-contact-line"><strong>Email:</strong> ${provider.email}</div>
                <div class="provider-contact-line"><strong>Visit Hours:</strong> ${provider.hours}</div>
              </div>
            </div>

            <div class="provider-standards">
              <h3>Verified Care &amp; Vaccination Standards</h3>
              <div class="standards-grid">
                ${provider.healthStandards
                  .map((std) => `<div class="standard-item">&#10003; ${std}</div>`)
                  .join('')}
              </div>
            </div>

            <h3 class="provider-pets-heading">Available Pets from ${provider.name}</h3>
            <div class="provider-pets-grid">
              ${providerPets
                .map(
                  (pet) => `
                  <div class="provider-pet-mini">
                    <img src="${base}${pet.image}" alt="${pet.name} — ${pet.breed}" loading="lazy">
                    <div class="provider-pet-mini-body">
                      <div class="provider-pet-mini-top">
                        <h4>${pet.name}</h4>
                        <span class="provider-pet-mini-price">${pet.price}</span>
                      </div>
                      <small style="color: var(--text-muted);">${pet.breed} &bull; ${pet.age} &bull; ${pet.gender}</small>
                      <div class="provider-pet-record">
                        ${pet.healthDetails[0]}
                      </div>
                      <div style="display: flex; gap: 0.5rem; margin-top: auto;">
                        <a href="${base}pages/pet-details.html?id=${encodeURIComponent(pet.id)}" class="btn btn-outline btn-sm" style="flex: 1;">
                          Profile
                        </a>
                        <a href="${base}pages/adoption.html?pet=${encodeURIComponent(pet.id)}" class="btn btn-primary btn-sm" style="flex: 1;">
                          Inquire
                        </a>
                      </div>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
          </article>
        `;
      })
      .join('');

    if (highlightedId) {
      const target = document.getElementById(`provider-${highlightedId}`);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 250);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', renderProviders);
})();
