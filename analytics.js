(function () {
  "use strict";

  const measurementId = "G-GKC6BMHDGZ";
  const consentKey = "northPoleAnalyticsConsent";
  let consent = readConsent();
  let gaLoaded = false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500
  });

  function readConsent() {
    try {
      return window.localStorage.getItem(consentKey);
    } catch (_) {
      return null;
    }
  }

  function storeConsent(value) {
    try {
      window.localStorage.setItem(consentKey, value);
    } catch (_) {}
  }

  function loadGa() {
    if (gaLoaded) return;
    gaLoaded = true;

    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    script.onload = function () {
      window.gtag("js", new Date());
      window.gtag("config", measurementId, {
        anonymize_ip: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
    };
    document.head.appendChild(script);
  }

  function grantConsent() {
    consent = "accepted";
    storeConsent(consent);
    hideBanner();
    ensureSettingsButton();
    loadGa();
  }

  function rejectConsent() {
    consent = "rejected";
    storeConsent(consent);
    window.gtag("consent", "update", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    hideBanner();
    ensureSettingsButton();
  }

  function withdrawConsent() {
    rejectConsent();
  }

  function injectStyles() {
    if (document.getElementById("north-pole-consent-styles")) return;
    const style = document.createElement("style");
    style.id = "north-pole-consent-styles";
    style.textContent = `
      .np-consent-banner {
        position:fixed;z-index:1000000;left:20px;right:20px;bottom:20px;
        max-width:820px;margin:auto;padding:18px 20px;
        display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center;
        border:1px solid rgba(254,205,108,.55);border-radius:12px;
        background:#290e30;color:#f3f5f9;
        box-shadow:0 18px 60px rgba(41,14,48,.35);
        font-family:"Segoe UI",Aptos,Arial,sans-serif;font-size:14px;line-height:1.45;
      }
      .np-consent-banner p{margin:0}.np-consent-banner strong{display:block;margin-bottom:3px;font-size:15px}
      .np-consent-banner a{color:#fecd6c;text-decoration:underline;text-underline-offset:3px}
      .np-consent-actions{display:flex;gap:8px}
      .np-consent-button{min-height:44px;border:1px solid #fecd6c;border-radius:8px;padding:10px 14px;background:transparent;color:#f3f5f9;font-weight:800;cursor:pointer}
      .np-consent-button-primary{background:#290e30;color:#fff}
      .np-consent-button:hover,.np-consent-button:focus-visible{box-shadow:0 0 0 3px rgba(254,205,108,.28);outline:none}
      .np-consent-settings{position:fixed;right:16px;bottom:16px;z-index:999999;min-height:40px;border:1px solid #290e30;border-radius:8px;background:#fffdf9;color:#290e30;padding:8px 11px;font-weight:800;cursor:pointer}
      @media(max-width:680px){
        .np-consent-banner{left:10px;right:10px;bottom:10px;grid-template-columns:1fr}
        .np-consent-actions{display:grid;grid-template-columns:1fr 1fr}
        .np-consent-settings{right:10px;bottom:10px}
      }
    `;
    document.head.appendChild(style);
  }

  function hideBanner() {
    const banner = document.getElementById("north-pole-consent-banner");
    if (banner) banner.remove();
  }

  function privacyHref() {
    const path = window.location.pathname;
    if (path.includes("/chapters/") || path.includes("/lessons/")) {
      return "../privacy.html";
    }
    return "privacy.html";
  }

  function showBanner() {
    if (document.getElementById("north-pole-consent-banner")) return;
    injectStyles();
    const banner = document.createElement("aside");
    banner.id = "north-pole-consent-banner";
    banner.className = "np-consent-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-modal", "false");
    banner.setAttribute("aria-label", "Analytics consent");
    banner.innerHTML =
      '<div><strong>Privacy and analytics</strong>' +
      '<p>We use Google Analytics 4 only after you agree. <a href="' + privacyHref() + '">Privacy notice</a></p></div>' +
      '<div class="np-consent-actions">' +
      '<button type="button" class="np-consent-button" data-consent="reject">Reject Analytics</button>' +
      '<button type="button" class="np-consent-button np-consent-button-primary" data-consent="accept">Accept Analytics</button>' +
      '</div>';
    document.body.appendChild(banner);
    banner.querySelector('[data-consent="accept"]').addEventListener("click", grantConsent);
    banner.querySelector('[data-consent="reject"]').addEventListener("click", rejectConsent);
  }

  function ensureSettingsButton() {
    if (consent === null) return;
    if (document.getElementById("north-pole-consent-settings")) return;
    injectStyles();
    const button = document.createElement("button");
    button.id = "north-pole-consent-settings";
    button.className = "np-consent-settings";
    button.type = "button";
    button.textContent = "Privacy & analytics";
    button.setAttribute("aria-label", "Change analytics privacy settings");
    button.addEventListener("click", showBanner);
    document.body.appendChild(button);
  }

  injectStyles();
  ensureSettingsButton();

  if (consent === "accepted") {
    loadGa();
  } else if (consent === null) {
    showBanner();
  }

  window.NorthPoleAnalytics = {
    openConsent: showBanner,
    withdrawConsent: withdrawConsent,
    getConsent: function () { return consent; }
  };
})();
