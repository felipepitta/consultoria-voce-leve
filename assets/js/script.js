document.querySelectorAll('a[data-plan]').forEach(function (link) {
  link.addEventListener('click', function () {
    var plano = link.getAttribute('data-plan');

    if (typeof fbq === 'function') {
      if (plano === 'trimestral' || plano === 'semestral') {
        fbq('track', 'InitiateCheckout', { content_name: plano });
      } else {
        fbq('trackCustom', 'CTAClick', { placement: plano });
      }
    }
  });
});
