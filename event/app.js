(function () {
  'use strict';
  const PRIVACY_URL = "https://wheeloffruits.github.io/WheelofFruits/Privacy.html";
  const toggle = document.getElementById('size-toggle');
  let maximized = false;

  function sendToUnity(action, params = {}) {
    try {
      if (window.iosapp && typeof window.iosapp.postMessage === 'function') {
        window.iosapp.postMessage(action, params);
        return true;
      }
      if (window.uniwebview && typeof window.uniwebview.send === 'function') {
        window.uniwebview.send(action, params);
        return true;
      }
    } catch (error) {
      console.warn('Game introduction bridge:', error);
      return false;
    }
    // Browser preview: no native action or visible debug message.
    return false;
  }
  function updateSize(value) {
    maximized = Boolean(value);
    const label = maximized ? 'Minimize' : 'Maximize';
    toggle.setAttribute('aria-pressed', String(maximized));
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
  }
  // Retain the previous native synchronization API for compatibility.
  window.EventCenter = { setMaximized: updateSize };
  window.GameIntro = window.EventCenter;

  toggle.addEventListener('click', function () {
    sendToUnity("maximize", {});
    updateSize(!maximized);
  });
  document.querySelectorAll('[data-close]').forEach(function (button) {
    button.addEventListener('click', function () {
      sendToUnity("close", {});
    });
  });
  document.getElementById('privacy-link').addEventListener('click', function () {
    sendToUnity("openwindow", { url: PRIVACY_URL });
  });
})();
