(function () {
  window.StampLingoConfig = {
    appVersion: 'v2.6',

    // Public issue tracker / feedback form URL for crowdsourced typo reports & feature ideas
    feedbackUrl: 'https://github.com/tedwongkin-creator/stamplingo/issues/new',

    // Paste your Buy Me a Coffee URL here once created (e.g. 'https://buymeacoffee.com/yourhandle')
    // When empty, coffee buttons stay hidden so visitors never hit a placeholder link.
    buyMeACoffeeUrl: '',

    // Optional: Cloudflare Web Analytics beacon token (100% free, zero-cookie privacy analytics)
    // Get from Cloudflare Dashboard -> Workers & Pages -> stamplingo -> Web Analytics
    cloudflareAnalyticsToken: '',

    // Optional: Umami Cloud (free 100k events/mo, privacy-friendly) for feature/course event analytics
    umamiWebsiteId: '',
    umamiScriptUrl: 'https://cloud.umami.is/script.js',

    // Optional: Google Analytics 4 Measurement ID (e.g. 'G-XXXXXXXXXX')
    ga4MeasurementId: '',

    // Set to true when packaging with Capacitor for Apple App Store (auto-hides external donation links per Apple Guideline 3.1.1)
    isNativeApp: false,

    canShowCoffee() {
      return (
        !this.isNativeApp &&
        typeof this.buyMeACoffeeUrl === 'string' &&
        /^https:\/\/(www\.)?(buymeacoffee\.com|ko-fi\.com)\/.+/i.test(this.buyMeACoffeeUrl.trim())
      );
    },
  };

  // Auto-inject Cloudflare Web Analytics beacon if configured (http/https only)
  if (
    typeof document !== 'undefined' &&
    typeof window !== 'undefined' &&
    window.location &&
    (window.location.protocol === 'http:' || window.location.protocol === 'https:') &&
    window.StampLingoConfig.cloudflareAnalyticsToken
  ) {
    const s = document.createElement('script');
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.dataset.cfBeacon = JSON.stringify({
      token: window.StampLingoConfig.cloudflareAnalyticsToken,
    });
    document.head.appendChild(s);
  }
})();
