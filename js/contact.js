document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const phone = document.getElementById('cf-phone').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    const text = `Hello PKC Timbers, my name is ${name} (contact: ${phone}).\n\n${message}`;
    window.open(`https://wa.me/919787311442?text=${encodeURIComponent(text)}`, '_blank');
    form.reset();
  });
});
