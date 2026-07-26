document.addEventListener('DOMContentLoaded', function () {
  var sparkleField = document.getElementById('sparkles');
  if (sparkleField) {
    var count = 40;
    for (var i = 0; i < count; i++) {
      var s = document.createElement('div');
      s.className = 'sparkle';
      s.style.left = Math.random() * 100 + '%';
      s.style.top = Math.random() * 100 + '%';
      s.style.animationDuration = (2 + Math.random() * 4) + 's';
      s.style.animationDelay = (Math.random() * 6) + 's';
      sparkleField.appendChild(s);
    }
  }

  var alerts = document.querySelectorAll('.alert');
  alerts.forEach(function (a) {
    setTimeout(function () {
      a.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      a.style.opacity = '0';
      a.style.transform = 'translateY(-8px)';
      setTimeout(function () { a.remove(); }, 400);
    }, 5000);
  });

  // ---------- تم زنده: پارالاکس با موس/لمس + کج‌کردن گوشی ----------
  var blobs = document.querySelectorAll('.bg-blob[data-parallax]');
  var spotlight = document.getElementById('spotlight');
  var winW = window.innerWidth;
  var winH = window.innerHeight;
  window.addEventListener('resize', function () {
    winW = window.innerWidth;
    winH = window.innerHeight;
  });

  function applyOffset(nx, ny, px, py) {
    // nx/ny: بین -1 و 1 (فاصله از مرکز صفحه) - برای پارالاکس بلاب‌ها
    // px/py: مختصات پیکسلی برای افکت نور دنبال‌کننده
    blobs.forEach(function (b) {
      var strength = parseFloat(b.getAttribute('data-parallax')) || 1;
      var moveX = nx * 26 * strength;
      var moveY = ny * 26 * strength;
      b.style.transform = 'translate(' + moveX + 'px, ' + moveY + 'px)';
    });
    if (spotlight && typeof px === 'number') {
      spotlight.style.setProperty('--sx', px + 'px');
      spotlight.style.setProperty('--sy', py + 'px');
    }
  }

  window.addEventListener('mousemove', function (e) {
    var nx = (e.clientX / winW) * 2 - 1;
    var ny = (e.clientY / winH) * 2 - 1;
    applyOffset(nx, ny, e.clientX, e.clientY);
  });

  window.addEventListener('touchmove', function (e) {
    if (!e.touches || !e.touches[0]) return;
    var t = e.touches[0];
    var nx = (t.clientX / winW) * 2 - 1;
    var ny = (t.clientY / winH) * 2 - 1;
    applyOffset(nx, ny, t.clientX, t.clientY);
  }, { passive: true });

  // کج کردن گوشی (لرزش/چرخش) هم بلاب‌ها رو حرکت می‌ده
  function handleTilt(e) {
    if (e.gamma === null || e.beta === null) return;
    var nx = Math.max(-1, Math.min(1, e.gamma / 30));
    var ny = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    applyOffset(nx, ny);
  }

  function enableTilt() {
    window.addEventListener('deviceorientation', handleTilt);
  }

  if (window.DeviceOrientationEvent) {
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      // iOS 13+: نیاز به یک تعامل کاربر برای گرفتن اجازه
      var grantOnce = function () {
        DeviceOrientationEvent.requestPermission().then(function (state) {
          if (state === 'granted') enableTilt();
        }).catch(function () {});
        document.removeEventListener('touchend', grantOnce);
        document.removeEventListener('click', grantOnce);
      };
      document.addEventListener('touchend', grantOnce, { once: true });
      document.addEventListener('click', grantOnce, { once: true });
    } else {
      enableTilt();
    }
  }
});
