var PLANOS_VALOR = {
  trimestral: { value: 500.00, currency: 'BRL' },
  semestral: { value: 750.00, currency: 'BRL' }
};

document.querySelectorAll('a[data-plan]').forEach(function (link) {
  link.addEventListener('click', function () {
    var plano = link.getAttribute('data-plan');

    if (typeof fbq !== 'function') return;

    if (plano === 'trimestral' || plano === 'semestral') {
      var preco = PLANOS_VALOR[plano];
      fbq('track', 'InitiateCheckout', {
        content_name: plano,
        content_ids: [plano],
        value: preco.value,
        currency: preco.currency
      });
      // Evento apartado por plano, para relatórios/segmentação separados no Ads Manager
      fbq('trackCustom', 'InitiateCheckout_' + plano, {
        content_name: plano,
        value: preco.value,
        currency: preco.currency
      });
    } else {
      fbq('trackCustom', 'CTAClick', { placement: plano });
    }
  });
});
