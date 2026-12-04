/**
 * PetHouse — Blue Cross Donation Page Logic
 * Handles amount selection, clearly labelled simulated payment confirmation,
 * and triggers the symbolic shelter gate opening animation ONLY after confirmation.
 */

(function () {
  let selectedAmount = 500;

  function selectPresetAmount(amount, buttons, customInput) {
    selectedAmount = amount;
    buttons.forEach((btn) => {
      btn.classList.toggle('selected', Number(btn.dataset.amount) === amount);
    });
    if (customInput) customInput.value = '';
  }

  function initDonationPage() {
    const presetButtons = document.querySelectorAll('.amount-option');
    const customInput = document.getElementById('custom-amount');
    const donorNameInput = document.getElementById('donor-name');
    const donorEmailInput = document.getElementById('donor-email');
    const simConfirmCheckbox = document.getElementById('sim-confirm-check');
    const donationForm = document.getElementById('donation-form');
    const errorEl = document.getElementById('donation-error');
    const gateStage = document.getElementById('sanctuary-gate-stage');
    const gateStatusText = document.getElementById('gate-status-text');
    const gateReceipt = document.getElementById('gate-receipt');
    const resetGateBtn = document.getElementById('reset-gate-btn');

    if (!donationForm) return;

    // Select preset from URL if passed (?amount=250)
    const params = new URLSearchParams(window.location.search);
    const presetParam = Number(params.get('amount'));
    if ([100, 250, 500, 1000].includes(presetParam)) {
      selectedAmount = presetParam;
    }
    selectPresetAmount(selectedAmount, presetButtons, customInput);

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.amount);
        selectPresetAmount(val, presetButtons, customInput);
        if (errorEl) errorEl.textContent = '';
      });
    });

    if (customInput) {
      customInput.addEventListener('input', () => {
        const customVal = Number(customInput.value);
        if (customVal > 0) {
          selectedAmount = customVal;
          presetButtons.forEach((b) => b.classList.remove('selected'));
        }
      });
    }

    donationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (errorEl) errorEl.textContent = '';

      const activeAmount =
        customInput && customInput.value.trim() !== ''
          ? Number(customInput.value)
          : selectedAmount;

      if (!activeAmount || activeAmount < 50) {
        errorEl.textContent = 'Please select a donation amount or enter at least ₹50 for this simulation.';
        return;
      }

      const donorName = donorNameInput ? donorNameInput.value.trim() : '';
      const donorEmail = donorEmailInput ? donorEmailInput.value.trim() : '';

      if (!donorName) {
        errorEl.textContent = 'Please enter your name for the simulated receipt.';
        donorNameInput.focus();
        return;
      }

      if (!donorEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail)) {
        errorEl.textContent = 'Please enter a valid email address.';
        donorEmailInput.focus();
        return;
      }

      if (!simConfirmCheckbox || !simConfirmCheckbox.checked) {
        errorEl.textContent =
          'Please acknowledge that this is a simulated demonstration payment before confirming.';
        return;
      }

      // Trigger symbolic gate opening animation ONLY after confirmed simulated payment
      if (gateStage) {
        gateStage.classList.remove('gate-opened');
        // Force reflow so re-confirming plays cleanly
        void gateStage.offsetWidth;
        gateStage.classList.add('gate-opened');
      }

      if (gateStatusText) {
        gateStatusText.textContent =
          'Thank you! The shelter gate is open — another rescued animal takes a step toward home.';
      }

      if (gateReceipt) {
        gateReceipt.textContent = `Simulated Receipt: ₹${activeAmount.toLocaleString('en-IN')} pledged by ${donorName} (Demo only — no real payment processed).`;
        gateReceipt.classList.remove('hidden');
      }

      if (resetGateBtn) {
        resetGateBtn.classList.remove('hidden');
      }

      if (window.PetHouseUI) {
        window.PetHouseUI.showToast(`Simulated donation of ₹${activeAmount} confirmed.`);
      }
    });

    if (resetGateBtn) {
      resetGateBtn.addEventListener('click', () => {
        if (gateStage) gateStage.classList.remove('gate-opened');
        if (gateStatusText) {
          gateStatusText.textContent =
            'Shelter gate is currently closed. Confirm a simulated contribution above to open the gate.';
        }
        if (gateReceipt) gateReceipt.classList.add('hidden');
        resetGateBtn.classList.add('hidden');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initDonationPage);
})();
