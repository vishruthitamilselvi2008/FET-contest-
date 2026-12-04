/**
 * PetHouse — Adoption Application Page Logic
 * Populates selected pet details, validates all application fields,
 * and shows a clearly labelled frontend prototype confirmation.
 */

(function () {
  if (!window.PetHouseData) return;

  function getBase() {
    return window.PetHouseNav ? window.PetHouseNav.getBasePath() : '../';
  }

  function renderPetPreview(pet) {
    const base = getBase();
    const previewEl = document.getElementById('selected-pet-preview');
    if (!previewEl || !pet) return;

    const isRescued = pet.category === 'rescued';
    previewEl.innerHTML = `
      <img src="${base}${pet.image}" alt="${pet.name} — ${pet.breed}">
      <span class="badge ${isRescued ? 'badge-rescued' : 'badge-breed'}" style="margin-bottom: 0.6rem;">
        ${isRescued ? 'Rescued Pet' : 'Breed Pet'}
      </span>
      <h2>${pet.name}</h2>
      <p class="selected-pet-meta">${pet.breed} &bull; ${pet.age} &bull; ${pet.gender}</p>
      <p class="selected-pet-meta"><strong>Location:</strong> ${pet.location}</p>
      <div class="selected-pet-note">
        ${
          isRescued
            ? pet.rescueStoryShort
            : `Listed via responsible provider (${pet.price}). Inquiry connects you to schedule a wellness review & visit.`
        }
      </div>
    `;
  }

  function populatePetSelector(selectedPetId) {
    const select = document.getElementById('pet-select');
    if (!select) return;

    window.PetHouseData.pets.forEach((pet) => {
      const option = document.createElement('option');
      option.value = pet.id;
      option.textContent = `${pet.name} — ${pet.breed} (${pet.category === 'rescued' ? 'Rescued' : 'Breed'})`;
      if (pet.id === selectedPetId) {
        option.selected = true;
      }
      select.appendChild(option);
    });

    select.addEventListener('change', () => {
      const chosen = window.PetHouseData.pets.find((p) => p.id === select.value);
      renderPetPreview(chosen);
    });
  }

  function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const group = input.closest('.form-group');
    const errorSpan = group ? group.querySelector('.field-error') : null;
    if (group) group.classList.toggle('has-error', Boolean(message));
    if (errorSpan) errorSpan.textContent = message || '';
  }

  function validateForm() {
    let valid = true;

    const name = document.getElementById('applicant-name').value.trim();
    const phone = document.getElementById('applicant-phone').value.trim();
    const email = document.getElementById('applicant-email').value.trim();
    const city = document.getElementById('applicant-city').value.trim();
    const environment = document.getElementById('living-environment').value;
    const reason = document.getElementById('adoption-reason').value.trim();

    if (name.length < 2) {
      setFieldError('applicant-name', 'Please enter your full name (at least 2 characters).');
      valid = false;
    } else {
      setFieldError('applicant-name', '');
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setFieldError('applicant-phone', 'Please enter a valid 10-digit contact number.');
      valid = false;
    } else {
      setFieldError('applicant-phone', '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('applicant-email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError('applicant-email', '');
    }

    if (city.length < 2) {
      setFieldError('applicant-city', 'Please enter your city.');
      valid = false;
    } else {
      setFieldError('applicant-city', '');
    }

    if (!environment) {
      setFieldError('living-environment', 'Please select your living environment.');
      valid = false;
    } else {
      setFieldError('living-environment', '');
    }

    if (reason.length < 15) {
      setFieldError(
        'adoption-reason',
        'Please share a short note (at least 15 characters) on why you wish to welcome this pet.'
      );
      valid = false;
    } else {
      setFieldError('adoption-reason', '');
    }

    return valid;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const paramPetId = params.get('pet');
    const initialPet =
      window.PetHouseData.pets.find((p) => p.id === paramPetId) || window.PetHouseData.pets[0];

    populatePetSelector(initialPet.id);
    renderPetPreview(initialPet);

    const form = document.getElementById('adoption-form');
    const formCard = document.getElementById('adoption-form-card');
    const confirmationCard = document.getElementById('adoption-confirmation');
    const confirmationSummary = document.getElementById('confirmation-summary');
    const submitAnotherBtn = document.getElementById('submit-another-btn');

    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const selectedId = document.getElementById('pet-select').value;
      const pet = window.PetHouseData.pets.find((p) => p.id === selectedId);
      const name = document.getElementById('applicant-name').value.trim();
      const phone = document.getElementById('applicant-phone').value.trim();
      const email = document.getElementById('applicant-email').value.trim();
      const city = document.getElementById('applicant-city').value.trim();
      const environment = document.getElementById('living-environment').value;

      if (confirmationSummary) {
        confirmationSummary.innerHTML = `
          <div><strong>Selected Companion:</strong> ${pet ? `${pet.name} (${pet.breed})` : 'Companion'}</div>
          <div><strong>Applicant:</strong> ${name}</div>
          <div><strong>Contact:</strong> ${phone} &bull; ${email}</div>
          <div><strong>City &amp; Home:</strong> ${city} (${environment})</div>
          <div><strong>Prototype Status:</strong> Frontend demonstration recorded locally — no external organization was contacted.</div>
        `;
      }

      if (formCard) formCard.classList.add('hidden');
      if (confirmationCard) {
        confirmationCard.classList.remove('hidden');
        confirmationCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      if (window.PetHouseUI) {
        window.PetHouseUI.showToast('Adoption application preview confirmed.');
      }
    });

    if (submitAnotherBtn) {
      submitAnotherBtn.addEventListener('click', () => {
        form.reset();
        const selectedId = document.getElementById('pet-select').value;
        const pet = window.PetHouseData.pets.find((p) => p.id === selectedId) || window.PetHouseData.pets[0];
        renderPetPreview(pet);
        if (confirmationCard) confirmationCard.classList.add('hidden');
        if (formCard) formCard.classList.remove('hidden');
      });
    }
  });
})();
