/**
 * PetHouse — Pet Stories Page Logic
 * Renders emotional demonstration rescue stories with before/after photos
 * and animated journey timelines.
 */

(function () {
  if (!window.PetHouseData) return;

  function getBase() {
    return window.PetHouseNav ? window.PetHouseNav.getBasePath() : '../';
  }

  function renderStories() {
    const root = document.getElementById('stories-stack');
    if (!root) return;

    const base = getBase();
    const stories = window.PetHouseData.stories;

    root.innerHTML = stories
      .map(
        (story) => `
        <article class="story-feature" id="${story.id}">
          <div class="story-feature-header">
            <div>
              <span class="eyebrow">${story.disclaimerLabel}</span>
              <h2>${story.petName}: ${story.subtitle}</h2>
              <p>${story.summary}</p>
            </div>
            <div class="story-meta-pills">
              <span class="badge badge-available">${story.adoptionStatus}</span>
              <span class="badge badge-rescued">Rescued Companion</span>
            </div>
          </div>

          <div class="recovery-comparison">
            <figure class="recovery-frame">
              <div class="recovery-frame-img">
                <img src="${base}${story.beforeImage}" alt="${story.petName} before recovery" loading="lazy">
                <span class="stage-label stage-before">Before Rescue</span>
              </div>
              <figcaption>${story.beforeCaption}</figcaption>
            </figure>

            <figure class="recovery-frame">
              <div class="recovery-frame-img">
                <img src="${base}${story.afterImage}" alt="${story.petName} after recovery" loading="lazy">
                <span class="stage-label stage-after">After Care</span>
              </div>
              <figcaption>${story.afterCaption}</figcaption>
            </figure>
          </div>

          <div class="journey-timeline-wrap">
            <div class="timeline" aria-label="${story.petName}'s recovery timeline">
              ${story.timeline
                .map(
                  (step) => `
                  <div class="timeline-step">
                    <span class="timeline-dot" aria-hidden="true"></span>
                    <div class="timeline-date">${step.date}</div>
                    <h3>${step.phase}</h3>
                    <p>${step.detail}</p>
                  </div>
                `
                )
                .join('')}
            </div>

            <aside class="story-outcome-box">
              <h3>Current Update</h3>
              <div class="outcome-row">
                <span>Current Condition</span>
                <strong>${story.currentCondition}</strong>
              </div>
              <div class="outcome-row">
                <span>Adoption Status</span>
                <strong>${story.adoptionStatus}</strong>
              </div>
              <div class="story-outcome-actions">
                <a href="${base}pages/pet-details.html?id=${encodeURIComponent(story.petId)}" class="btn btn-outline btn-sm">
                  View ${story.petName}'s Full Profile
                </a>
                <a href="${base}pages/adoption.html?pet=${encodeURIComponent(story.petId)}" class="btn btn-primary btn-sm">
                  Inquire About Adopting ${story.petName}
                </a>
              </div>
            </aside>
          </div>
        </article>
      `
      )
      .join('');
  }

  function animateTimelineSteps() {
    const steps = document.querySelectorAll('.timeline-step');
    if (!steps.length) return;

    if (!('IntersectionObserver' in window)) {
      steps.forEach((s) => s.classList.add('visible'));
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
      { threshold: 0.15 }
    );

    steps.forEach((step) => observer.observe(step));
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderStories();
    animateTimelineSteps();
  });
})();
