/**
 * PetHouse — Individual Pet Details Page Logic
 * Loads pet profile by ?id= parameter, powers interactive photo & video gallery,
 * displays health/care details, and connects to Adoption or Provider pages.
 */

(function () {
  if (!window.PetHouseData) return;

  function getBase() {
    return window.PetHouseNav ? window.PetHouseNav.getBasePath() : '../';
  }

  function findPet() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const pets = window.PetHouseData.pets;
    return pets.find((p) => p.id === id) || pets[0];
  }

  function renderPetProfile(pet) {
    const base = getBase();
    const isRescued = pet.category === 'rescued';
    const provider = pet.providerId
      ? window.PetHouseData.providers.find((pr) => pr.id === pet.providerId)
      : null;

    document.title = `${pet.name} — PetHouse`;

    const breadcrumbCurrent = document.getElementById('breadcrumb-pet-name');
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = pet.name;

    const container = document.getElementById('pet-detail-root');
    if (!container) return;

    const galleryItems = [
      ...pet.gallery,
      {
        type: 'video-preview',
        title: pet.videoSummary ? pet.videoSummary.title : `${pet.name} Highlight Clip`,
        duration: pet.videoSummary ? pet.videoSummary.duration : '0:18',
        note: pet.videoSummary ? pet.videoSummary.note : 'Sample video preview placeholder',
        poster: pet.image
      }
    ];

    const primaryAction = isRescued
      ? `<a href="${base}pages/adoption.html?pet=${encodeURIComponent(pet.id)}" class="btn btn-primary">Adopt ${pet.name}</a>`
      : `<a href="${base}pages/shop-details.html?provider=${encodeURIComponent(pet.providerId)}" class="btn btn-primary">Contact Provider</a>`;

    const secondaryAction = isRescued
      ? `<a href="${base}pages/stories.html" class="btn btn-outline">Read Rescue Stories</a>`
      : `<a href="${base}pages/adoption.html?pet=${encodeURIComponent(pet.id)}" class="btn btn-outline">Request Visit / Inquiry</a>`;

    container.innerHTML = `
      <div class="pet-detail-layout">
        <!-- Left: Interactive Media Gallery -->
        <section class="pet-gallery-card" aria-label="Pet photos and video preview">
          <div class="gallery-stage" id="gallery-stage">
            <img src="${base}${galleryItems[0].src}" alt="${pet.name}">
          </div>
          <p class="gallery-caption" id="gallery-caption">${galleryItems[0].caption}</p>

          <div class="gallery-thumbs" role="list">
            ${galleryItems
              .map((item, idx) => {
                if (item.type === 'video-preview') {
                  return `
                    <button
                      type="button"
                      class="gallery-thumb video-preview-tile"
                      data-index="${idx}"
                      aria-label="Play video preview for ${pet.name}"
                    >
                      <span>&#9654; Video</span>
                      <small>${item.duration}</small>
                    </button>
                  `;
                }
                return `
                  <button
                    type="button"
                    class="gallery-thumb ${idx === 0 ? 'active' : ''}"
                    data-index="${idx}"
                    aria-label="View photo ${idx + 1} of ${pet.name}"
                  >
                    <img src="${base}${item.src}" alt="${item.caption}">
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>

        <!-- Right: Pet Summary & CTA -->
        <section class="pet-summary-card">
          <div class="pet-summary-badges">
            <span class="badge ${isRescued ? 'badge-rescued' : 'badge-breed'}">
              ${isRescued ? 'Rescued Pet' : 'Breed Pet'}
            </span>
            <span class="badge ${isRescued ? 'badge-available' : 'badge-verified'}">
              ${pet.availability}
            </span>
            ${pet.healthVerified ? '<span class="badge badge-verified">Health Verified (Sample)</span>' : ''}
          </div>

          <h1>${pet.name}</h1>
          <p class="pet-subtitle">${pet.breed} &bull; ${pet.location}</p>

          <div class="pet-specs-grid">
            <div class="pet-spec-item">
              <span>Age</span>
              <strong>${pet.age}</strong>
            </div>
            <div class="pet-spec-item">
              <span>Gender</span>
              <strong>${pet.gender}</strong>
            </div>
            <div class="pet-spec-item">
              <span>${isRescued ? 'Adoption Status' : 'Provider Fee'}</span>
              <strong>${isRescued ? pet.availability : pet.price}</strong>
            </div>
            <div class="pet-spec-item">
              <span>${isRescued ? 'Care Setting' : 'Responsible Provider'}</span>
              <strong>${isRescued ? 'Foster Care' : provider ? provider.name : 'Verified Partner'}</strong>
            </div>
          </div>

          <h3>Personality &amp; Temperament</h3>
          <div class="trait-pills">
            ${pet.personality.map((trait) => `<span class="trait-pill">${trait}</span>`).join('')}
          </div>
          <p>${pet.behavior}</p>

          <div class="pet-detail-cta">
            ${primaryAction}
            ${secondaryAction}
          </div>
        </section>
      </div>

      <!-- Detailed Info Panels -->
      <div class="pet-info-sections">
        ${
          isRescued && pet.rescueJourney
            ? `
            <article class="info-panel rescue-journey-panel">
              <span class="eyebrow">Rescue &amp; Recovery Journey (Sample Demonstration)</span>
              <h2>How ${pet.name} Found Safety</h2>
              <p>${pet.rescueJourney}</p>
            </article>
          `
            : ''
        }

        <article class="info-panel">
          <h2>Health &amp; Vaccination Record</h2>
          <p>
            ${
              pet.healthVerified
                ? 'Verified sample wellness checklist maintained prior to placement:'
                : 'Health records are shared directly at meet-and-greet:'
            }
          </p>
          <ul>
            ${pet.healthDetails.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </article>

        <article class="info-panel">
          <h2>Feeding &amp; Daily Care Guide</h2>
          <p>${pet.feedingCare}</p>
          ${
            provider
              ? `<p style="margin-top: 1rem;"><strong>Listed by:</strong> <a href="${base}pages/shop-details.html?provider=${encodeURIComponent(provider.id)}" style="color: var(--terracotta-dark); text-decoration: underline;">${provider.name} (${provider.location})</a></p>`
              : `<p style="margin-top: 1rem;"><strong>Privacy-safe location:</strong> Exact foster address is shared only after adoption screening.</p>`
          }
        </article>
      </div>
    `;

    // Bind gallery switching
    const stage = document.getElementById('gallery-stage');
    const captionEl = document.getElementById('gallery-caption');
    const thumbs = container.querySelectorAll('.gallery-thumb');

    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const index = Number(btn.dataset.index);
        const item = galleryItems[index];

        thumbs.forEach((t) => t.classList.remove('active'));
        btn.classList.add('active');

        if (item.type === 'video-preview') {
          stage.innerHTML = `
            <div class="video-stage-panel">
              <div class="video-play-badge" aria-hidden="true">&#9654;</div>
              <h3>${item.title}</h3>
              <p style="color: rgba(247,241,231,0.85); max-width: 380px;">
                Interactive video slot (${item.duration}). Place an MP4 clip inside <code>assets/videos/</code> to stream real motion footage here.
              </p>
              <button type="button" class="btn btn-ivory btn-sm" id="back-to-photo-btn">Return to Photos</button>
            </div>
          `;
          captionEl.textContent = item.note;
          const backBtn = document.getElementById('back-to-photo-btn');
          if (backBtn) {
            backBtn.addEventListener('click', () => thumbs[0].click());
          }
        } else {
          stage.innerHTML = `<img src="${base}${item.src}" alt="${item.caption}">`;
          captionEl.textContent = item.caption;
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const pet = findPet();
    if (pet) renderPetProfile(pet);
  });
})();
