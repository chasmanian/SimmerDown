// Production and dev web app links. Add ?env=dev to the site address to use dev.
const SIMMER_URLS = {
  prod: 'https://script.google.com/macros/s/AKfycbwPMJpedFOEsFbavUSWybGu5OwQ1DnUqZ-9capDoNuTJdW-FZm260GoZtX0Kl50vuA7jg/exec',
  dev:  'https://script.google.com/macros/s/AKfycbwPMJpedFOEsFbavUSWybGu5OwQ1DnUqZ-9capDoNuTJdW-FZm260GoZtX0Kl50vuA7jg/exec'
};
window.SIMMER_URL = /[?&]env=dev\b/.test(location.search) ? SIMMER_URLS.dev : SIMMER_URLS.prod;
