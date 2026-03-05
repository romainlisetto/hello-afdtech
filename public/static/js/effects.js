/* ============================================
   AFD.TECH — Visual Effects
   Scroll reveal, foil card, copy email, header
   ============================================ */

(function () {
  'use strict';

  // ---- SCROLL REVEAL ----
  function initScrollReveal() {
    var elements = document.querySelectorAll(
      '.mission-item, .super-skill, .profile-item, .perk, .cta-section, .foil-card'
    );
    elements.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 6) * 0.06 + 's';
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(function (el) { observer.observe(el); });
  }

  // ---- FOIL CARD TILT + METALLIC EFFECT ----
  function initFoilCard() {
    var col = document.getElementById('hero-card-col');
    var card = document.getElementById('foil-card');
    if (!col || !card) return;

    var foilCanvas = card.querySelector('.foil-card-canvas');
    var shine = card.querySelector('.foil-card-shine');
    var foilFrame = col.querySelector('.foil-frame');

    col.addEventListener('mouseenter', function () {
      col.style.transition = 'none';
    });

    col.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var centerX = rect.width / 2;
      var centerY = rect.height / 2;
      var rotateX = ((y - centerY) / centerY) * -4;
      var rotateY = ((x - centerX) / centerX) * 4;

      col.style.transform =
        'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale(1.02)';

      if (shine) {
        var shineX = (x / rect.width) * 100;
        shine.style.backgroundPosition = (200 - shineX * 3) + '% 0';
      }

      if (foilCanvas && foilCanvas.width > 0) {
        var imgWrap = card.querySelector('.foil-card-image-wrap');
        if (imgWrap) {
          var imgRect = imgWrap.getBoundingClientRect();
          var mx = (e.clientX - imgRect.left) / imgRect.width;
          var my = (e.clientY - imgRect.top) / imgRect.height;
          drawMetallicFoil(foilCanvas, mx, my);
        }
      }

      if (foilFrame) {
        var frameRect = foilFrame.getBoundingClientRect();
        var lx = ((e.clientX - frameRect.left) / frameRect.width) * 100;
        var ly = ((e.clientY - frameRect.top) / frameRect.height) * 100;
        foilFrame.style.setProperty('--light-x', lx + '%');
        foilFrame.style.setProperty('--light-y', ly + '%');
      }
    });

    col.addEventListener('mouseleave', function () {
      col.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
      col.style.transform = '';
      if (foilCanvas && foilCanvas.width > 0) {
        var ctx = foilCanvas.getContext('2d');
        ctx.clearRect(0, 0, foilCanvas.width, foilCanvas.height);
      }
      if (foilFrame) {
        foilFrame.style.removeProperty('--light-x');
        foilFrame.style.removeProperty('--light-y');
      }
    });
  }

  function drawMetallicFoil(canvas, mx, my) {
    var ctx = canvas.getContext('2d');
    var w = canvas.width;
    var h = canvas.height;
    if (w === 0 || h === 0) return;

    ctx.clearRect(0, 0, w, h);
    mx = Math.max(0, Math.min(1, mx));
    my = Math.max(0, Math.min(1, my));

    var cx = mx * w;
    var cy = my * h;

    var blobs = [
      { dx: -0.08, dy: -0.12, color: '180,200,235', a: 0.7, r: 0.85 },
      { dx: 0.15, dy: 0.08, color: '195,210,235', a: 0.55, r: 0.75 },
      { dx: 0.03, dy: -0.18, color: '160,180,215', a: 0.6, r: 0.80 },
      { dx: -0.12, dy: 0.15, color: '225,235,248', a: 0.45, r: 0.70 },
      { dx: 0.10, dy: 0.20, color: '130,155,195', a: 0.5, r: 0.75 },
    ];

    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      var bx = cx + b.dx * w;
      var by = cy + b.dy * h;
      var radius = b.r * Math.min(w, h);
      var grad = ctx.createRadialGradient(bx, by, 0, bx, by, radius);
      grad.addColorStop(0, 'rgba(' + b.color + ',' + b.a + ')');
      grad.addColorStop(0.5, 'rgba(' + b.color + ',' + (b.a * 0.3) + ')');
      grad.addColorStop(1, 'rgba(' + b.color + ',0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    var shineR = 0.45 * Math.min(w, h);
    var shineGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, shineR);
    shineGrad.addColorStop(0, 'rgba(255,255,255,0.28)');
    shineGrad.addColorStop(0.2, 'rgba(200,215,240,0.15)');
    shineGrad.addColorStop(0.5, 'rgba(160,185,225,0.08)');
    shineGrad.addColorStop(1, 'rgba(160,185,225,0)');
    ctx.fillStyle = shineGrad;
    ctx.fillRect(0, 0, w, h);

    if (canvas._mask) {
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(canvas._mask, 0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  function initFoilMask() {
    var card = document.getElementById('foil-card');
    if (!card) return;

    var img = card.querySelector('.foil-card-img');
    var foilCanvas = card.querySelector('.foil-card-canvas');
    if (!img || !foilCanvas) return;

    var setup = function () {
      var origW = img.naturalWidth;
      var origH = img.naturalHeight;
      if (!origW || !origH) return;

      var containerW = img.clientWidth;
      var containerH = img.clientHeight;
      if (!containerW || !containerH) return;

      var coverScale = Math.max(containerW / origW, containerH / origH);
      var rendW = origW * coverScale;
      var rendH = origH * coverScale;
      var sx = (rendW - containerW) / 2 / coverScale;
      var sy = (rendH - containerH) / 2 / coverScale;
      var sw = containerW / coverScale;
      var sh = containerH / coverScale;

      var w = Math.round(containerW * 0.5);
      var h = Math.round(containerH * 0.5);

      foilCanvas.width = w;
      foilCanvas.height = h;

      try {
        var tmpCanvas = document.createElement('canvas');
        var tmpCtx = tmpCanvas.getContext('2d');
        tmpCanvas.width = w;
        tmpCanvas.height = h;
        tmpCtx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

        var imageData = tmpCtx.getImageData(0, 0, w, h);
        var px = imageData.data;

        for (var i = 0; i < px.length; i += 4) {
          var brightness = (px[i] + px[i + 1] + px[i + 2]) / 3;
          var isBg = brightness > 160;
          px[i] = 255;
          px[i + 1] = 255;
          px[i + 2] = 255;
          px[i + 3] = isBg ? 255 : 0;
        }

        tmpCtx.putImageData(imageData, 0, 0);

        var maskCanvas = document.createElement('canvas');
        var maskCtx = maskCanvas.getContext('2d');
        maskCanvas.width = w;
        maskCanvas.height = h;
        maskCtx.filter = 'blur(6px)';
        maskCtx.drawImage(tmpCanvas, 0, 0);

        foilCanvas._mask = maskCanvas;
      } catch (err) {
        console.warn('[FOIL] Mask failed:', err.message);
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      setup();
    } else {
      img.addEventListener('load', setup);
    }
  }

  // ---- COPY EMAIL ----
  function initCopyEmail() {
    var btn = document.getElementById('copy-email-btn');
    if (!btn) return;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var email = btn.getAttribute('data-email') || btn.querySelector('.cta-button-label')?.textContent || '';
      navigator.clipboard.writeText(email).then(function () {
        btn.classList.add('copying');
        setTimeout(function () {
          btn.classList.remove('copying');
          btn.classList.add('copied');
          setTimeout(function () {
            btn.classList.remove('copied');
          }, 2000);
        }, 180);
      });
    });
  }

  // ---- SMOOTH SCROLL ----
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ---- HEADER SCROLL EFFECT ----
  function initHeaderScroll() {
    var header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 100) {
        header.style.borderBottomColor = 'rgba(161, 0, 255, 0.1)';
      } else {
        header.style.borderBottomColor = 'rgba(255, 255, 255, 0.06)';
      }
    });
  }

  // ---- INIT ----
  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initFoilCard();
    initFoilMask();
    initCopyEmail();
    initSmoothScroll();
    initHeaderScroll();
  });
})();
