// ---- Scroll-triggered reveal ----
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || items.length === 0) {
    items.forEach(function (el) { el.classList.add('in-view'); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = (el.dataset.staggerIndex || 0) * 90;
          setTimeout(function () {
            el.classList.add('in-view');
          }, delay);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.18 }
  );

  // stagger cards within the same group (pain-grid) based on DOM order
  document.querySelectorAll('.pain-grid .reveal').forEach(function (el, i) {
    el.dataset.staggerIndex = i;
  });

  items.forEach(function (el) { observer.observe(el); });
})();

// ---- Consent toggle demo ----
(function () {
  var preview = document.getElementById('preview-list');
  var toggles = document.querySelectorAll('.consent-toggle input[data-category]');
  if (!preview || toggles.length === 0) return;

  var labels = {
    identity: 'Identity verification',
    ratings: 'Ratings & reviews',
    history: 'Full work history',
    training: 'Training & skill certificates'
  };

  function render() {
    preview.innerHTML = '';
    toggles.forEach(function (input) {
      var category = input.getAttribute('data-category');
      var li = document.createElement('li');
      var isShared = input.checked;
      li.className = isShared ? 'is-shared' : '';
      li.innerHTML =
        '<span class="dot" aria-hidden="true"></span>' +
        labels[category] +
        (isShared ? '' : ' — not shared');
      preview.appendChild(li);
    });
  }

  toggles.forEach(function (input) {
    input.addEventListener('change', render);
  });

  render();
})();

// ---- Audience switcher ----
(function () {
  var tabs = document.querySelectorAll('.switcher-tab');
  var panels = document.querySelectorAll('.switcher-panel');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var audience = tab.getAttribute('data-audience');

      tabs.forEach(function (t) {
        var isActive = t === tab;
        t.classList.toggle('is-active', isActive);
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      panels.forEach(function (panel) {
        var isMatch = panel.getAttribute('data-audience-panel') === audience;
        panel.classList.toggle('is-active', isMatch);
        panel.hidden = !isMatch;
      });
    });
  });
})();
