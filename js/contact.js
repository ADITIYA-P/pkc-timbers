document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  let isSubmitting = false;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nameEl = document.getElementById('cf-name');
    const phoneEl = document.getElementById('cf-phone');
    const messageEl = document.getElementById('cf-message');

    const name = nameEl.value.trim();
    const phone = phoneEl.value.trim();
    const message = messageEl.value.trim();

    const digitsOnly = phone.replace(/\D/g, '');
    if (!name) {
      nameEl.setCustomValidity('Please enter your name.');
      nameEl.reportValidity();
      return;
    }
    nameEl.setCustomValidity('');

    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      phoneEl.setCustomValidity('Please enter a valid 10-digit phone number.');
      phoneEl.reportValidity();
      return;
    }
    phoneEl.setCustomValidity('');

    if (!message) {
      messageEl.setCustomValidity('Please enter your message or requirement.');
      messageEl.reportValidity();
      return;
    }
    messageEl.setCustomValidity('');

    isSubmitting = true;
    const text = `Hello PKC Timbers, my name is ${name} (contact: ${phone}).\n\n${message}`;
    window.open(`https://wa.me/919787311442?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    form.reset();

    setTimeout(() => { isSubmitting = false; }, 1000);
  });
});
