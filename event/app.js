(function () {
  'use strict';
  const PRIVACY_URL = "https://wheeloffruits.github.io/WheelofFruits/Privacy.html";
  const toggle = document.getElementById('size-toggle');
  let maximized = false;
  let imagesStarted = false;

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
  // No image network requests are made during initial document loading.
  function loadImages() {
    if (imagesStarted) return;
    imagesStarted = true;
    document.querySelectorAll('img[data-src]').forEach(function (img) {
      const figure = img.closest('figure');
      img.addEventListener('load', function () {
        img.classList.add('image-loaded');
        if (figure) figure.classList.remove('image-pending');
      }, { once: true });
      img.addEventListener('error', function () {
        if (figure) {
          figure.classList.remove('image-pending');
          figure.classList.add('image-error');
        }
      }, { once: true });
      img.src = img.dataset.src;
    });
  }

  // Always start on a later task, after the window load event has completed.
  function scheduleImages() {
    setTimeout(loadImages, 0);
  }
  function startImages() {
    if (document.readyState === 'complete') scheduleImages();
    else window.addEventListener('load', scheduleImages, { once: true });
  }

  // Retain the previous native synchronization API for compatibility.
  window.EventCenter = { setMaximized: updateSize, loadImages: startImages };
  window.GameIntro = window.EventCenter;

  // Default: automatic after window.load. For strict native ordering,
  // append ?images=manual and invoke GameIntro.loadImages() in OnPageFinished.
  if (new URLSearchParams(window.location.search).get('images') !== 'manual') {
    startImages();
  }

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
