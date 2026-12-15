(function () {
  // Lightweight, zero-PII, offline-safe event analytics wrapper.
  // Automatically activates only when umamiWebsiteId or ga4MeasurementId is configured in js/config.js.
  const cfg = window.StampLingoConfig || {};
  const isHttp =
    typeof window !== 'undefined' &&
    window.location &&
    (window.location.protocol === 'http:' || window.location.protocol === 'https:');

  if (isHttp && typeof document !== 'undefined') {
    if (cfg.umamiWebsiteId) {
      const s = document.createElement('script');
      s.defer = true;
      s.src = cfg.umamiScriptUrl || 'https://cloud.umami.is/script.js';
      s.dataset.websiteId = cfg.umamiWebsiteId;
      document.head.appendChild(s);
    }

    if (cfg.ga4MeasurementId) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', cfg.ga4MeasurementId, { anonymize_ip: true });
      const gs = document.createElement('script');
      gs.async = true;
      gs.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cfg.ga4MeasurementId)}`;
      document.head.appendChild(gs);
    }
  }

  function track(eventName, props = {}) {
    if (!eventName || !isHttp) return;
    try {
      if (window.umami && typeof window.umami.track === 'function') {
        window.umami.track(eventName, props);
      }
    } catch (e) {}
    try {
      if (typeof window.gtag === 'function' && cfg.ga4MeasurementId) {
        window.gtag('event', eventName, props);
      }
    } catch (e) {}
  }

  window.Analytics = { track };
})();
