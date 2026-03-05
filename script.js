/* ============================================
   AFD.TECH — Romain recrute les Avengers
   Interactions & Animations
   ============================================ */

(function () {
    'use strict';

    // ---- SCROLL REVEAL ----
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.card, .cta-section, .footer');
        reveals.forEach((el, i) => {
            el.classList.add('reveal');
            el.style.setProperty('--i', i);
        });

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        reveals.forEach((el) => observer.observe(el));
    }

    // ---- CARD TILT 3D + FOIL EFFECT ----
    function initCardTilt() {
        const cards = document.querySelectorAll('.card');

        cards.forEach((card) => {
            const imageWrap = card.querySelector('.card-image-wrap');
            const foilCanvas = card.querySelector('.card-foil-canvas');

            card.addEventListener('mouseenter', () => {
                card.style.transition = 'none';
            });

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -3;
                const rotateY = ((x - centerX) / centerX) * 3;

                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02) translateY(-6px)`;

                // Card title foil follows mouse position
                const cardFoilX = (x / rect.width) * 80;
                card.style.setProperty('--foil-x', cardFoilX + '%');

                // Draw foil on canvas using image wrap coordinates
                if (foilCanvas && foilCanvas.width > 0 && imageWrap) {
                    const imgRect = imageWrap.getBoundingClientRect();
                    const mx = (e.clientX - imgRect.left) / imgRect.width;
                    const my = (e.clientY - imgRect.top) / imgRect.height;
                    drawFoil(foilCanvas, mx, my);
                }
            });

            card.addEventListener('mouseleave', () => {
                card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
                card.style.transform = '';
                // Clear canvas on leave
                if (foilCanvas && foilCanvas.width > 0) {
                    var ctx = foilCanvas.getContext('2d');
                    ctx.clearRect(0, 0, foilCanvas.width, foilCanvas.height);
                }
            });
        });
    }

    // Draw the foil effect onto a canvas, masked to purple areas
    function drawFoil(canvas, mx, my) {
        var ctx = canvas.getContext('2d');
        var w = canvas.width;
        var h = canvas.height;
        if (w === 0 || h === 0) return;

        ctx.clearRect(0, 0, w, h);

        // Clamp mouse position
        mx = Math.max(0, Math.min(1, mx));
        my = Math.max(0, Math.min(1, my));

        // Draw colored blobs that follow the mouse
        var cx = mx * w;
        var cy = my * h;
        var blobs = [
            { dx: -0.10, dy: -0.15, color: '255,50,120',  a: 0.95, r: 0.90 },
            { dx:  0.20, dy:  0.10, color: '0,180,255',    a: 0.90, r: 0.85 },
            { dx:  0.05, dy: -0.20, color: '180,0,255',    a: 0.95, r: 0.88 },
            { dx: -0.15, dy:  0.20, color: '255,210,0',    a: 0.85, r: 0.82 },
            { dx:  0.15, dy:  0.25, color: '0,255,150',    a: 0.85, r: 0.85 },
        ];

        for (var i = 0; i < blobs.length; i++) {
            var b = blobs[i];
            var bx = cx + b.dx * w;
            var by = cy + b.dy * h;
            var radius = b.r * Math.min(w, h);
            var grad = ctx.createRadialGradient(bx, by, 0, bx, by, radius);
            grad.addColorStop(0, 'rgba(' + b.color + ',' + b.a + ')');
            grad.addColorStop(1, 'rgba(' + b.color + ',0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);
        }

        // White shine at cursor
        var shineR = 0.55 * Math.min(w, h);
        var shineGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, shineR);
        shineGrad.addColorStop(0, 'rgba(255,255,255,0.3)');
        shineGrad.addColorStop(0.3, 'rgba(255,255,255,0.1)');
        shineGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = shineGrad;
        ctx.fillRect(0, 0, w, h);

        // Clip to mask if available: only keep pixels where mask is opaque (purple bg)
        if (canvas._mask) {
            ctx.globalCompositeOperation = 'destination-in';
            ctx.drawImage(canvas._mask, 0, 0, w, h);
            ctx.globalCompositeOperation = 'source-over';
        }
    }

    // ---- MODALS ----
    function initModals() {
        const cards = document.querySelectorAll('.card');
        const modals = document.querySelectorAll('.modal');
        let activeModal = null;

        function openModal(profileId) {
            const modal = document.getElementById('modal-' + profileId);
            if (!modal) return;

            activeModal = modal;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Animate skill bars
            setTimeout(() => {
                const bars = modal.querySelectorAll('.skill-bar');
                bars.forEach((bar) => {
                    const level = bar.getAttribute('data-level');
                    const fill = bar.querySelector('.skill-fill');
                    fill.style.width = level + '%';
                });
            }, 300);
        }

        function closeModal() {
            if (!activeModal) return;

            // Reset skill bars
            const bars = activeModal.querySelectorAll('.skill-fill');
            bars.forEach((fill) => (fill.style.width = '0%'));

            activeModal.classList.remove('active');
            document.body.style.overflow = '';
            activeModal = null;
        }

        // Card click -> open modal
        cards.forEach((card) => {
            card.addEventListener('click', () => {
                const profileId = card.getAttribute('data-profile');
                openModal(profileId);
            });
        });

        // Close buttons
        modals.forEach((modal) => {
            const closeBtn = modal.querySelector('.modal-close');
            const backdrop = modal.querySelector('.modal-backdrop');

            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                closeModal();
            });

            backdrop.addEventListener('click', closeModal);

            // Prevent modal content clicks from closing
            modal.querySelector('.modal-content').addEventListener('click', (e) => {
                e.stopPropagation();
            });
        });

        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
    }

    // ---- HERO ARROW SCROLL ----
    function initHeroArrow() {
        const arrow = document.querySelector('.hero-arrow');
        if (!arrow) return;

        arrow.addEventListener('click', () => {
            const target = document.getElementById('champions');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });

        arrow.style.cursor = 'pointer';
    }

    // ---- PARALLAX HEADER ----
    function initParallax() {
        const header = document.querySelector('.header');
        if (!header) return;

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrollY = window.scrollY;
                    const opacity = Math.max(0, 1 - scrollY / 400);
                    header.style.opacity = opacity;
                    header.style.transform = `translateY(${scrollY * 0.3}px)`;
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // ---- FOIL COLOR MASK ----
    // Generates a mask canvas from each card image (purple = visible, person = hidden)
    // and attaches it to the visible foil canvas for compositing
    function initFoilMasks() {
        const wraps = document.querySelectorAll('.card-image-wrap');

        wraps.forEach((wrap) => {
            const img = wrap.querySelector('.card-avatar');
            const foilCanvas = wrap.querySelector('.card-foil-canvas');
            if (!img || !foilCanvas) return;

            const setup = () => {
                const origW = img.naturalWidth;
                const origH = img.naturalHeight;
                if (!origW || !origH) {
                    console.warn('[FOIL] Image not loaded:', img.src);
                    return;
                }

                // Calculate object-fit: cover crop
                const containerW = img.clientWidth;
                const containerH = img.clientHeight;
                if (!containerW || !containerH) return;

                const coverScale = Math.max(containerW / origW, containerH / origH);
                const rendW = origW * coverScale;
                const rendH = origH * coverScale;
                // Source crop rectangle in natural image pixels
                const sx = (rendW - containerW) / 2 / coverScale;
                const sy = (rendH - containerH) / 2 / coverScale;
                const sw = containerW / coverScale;
                const sh = containerH / coverScale;

                // Canvas matches the visible area aspect ratio
                const w = Math.round(containerW * 0.5);
                const h = Math.round(containerH * 0.5);

                // Size the visible foil canvas
                foilCanvas.width = w;
                foilCanvas.height = h;

                // Build the mask on a temp canvas
                try {
                    const tmpCanvas = document.createElement('canvas');
                    const tmpCtx = tmpCanvas.getContext('2d');
                    tmpCanvas.width = w;
                    tmpCanvas.height = h;
                    // Draw only the visible (cropped) portion of the image
                    tmpCtx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

                    const imageData = tmpCtx.getImageData(0, 0, w, h);
                    const px = imageData.data;

                    let purpleCount = 0;
                    for (let i = 0; i < px.length; i += 4) {
                        const r = px[i] / 255;
                        const g = px[i + 1] / 255;
                        const b = px[i + 2] / 255;
                        const max = Math.max(r, g, b);
                        const min = Math.min(r, g, b);
                        const l = (max + min) / 2;
                        let hue = 0, sat = 0;

                        if (max !== min) {
                            const d = max - min;
                            sat = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                            if (max === r) hue = ((g - b) / d + (g < b ? 6 : 0)) / 6;
                            else if (max === g) hue = ((b - r) / d + 2) / 6;
                            else hue = ((r - g) / d + 4) / 6;
                        }
                        hue *= 360;

                        // Purple/violet detection
                        const isPurple = hue >= 230 && hue <= 340 && sat > 0.1;
                        if (isPurple) purpleCount++;
                        // Alpha mask: opaque where purple, transparent where person
                        px[i] = 255;
                        px[i + 1] = 255;
                        px[i + 2] = 255;
                        px[i + 3] = isPurple ? 255 : 0;
                    }

                    tmpCtx.putImageData(imageData, 0, 0);

                    // Blur for softer edges
                    const maskCanvas = document.createElement('canvas');
                    const maskCtx = maskCanvas.getContext('2d');
                    maskCanvas.width = w;
                    maskCanvas.height = h;
                    maskCtx.filter = 'blur(4px)';
                    maskCtx.drawImage(tmpCanvas, 0, 0);

                    // Store mask on the visible canvas for use in drawFoil()
                    foilCanvas._mask = maskCanvas;

                    const totalPx = (px.length / 4);
                    console.log('[FOIL] Mask OK for', img.src, '— purple:', Math.round(purpleCount / totalPx * 100) + '%', 'person:', Math.round((totalPx - purpleCount) / totalPx * 100) + '%');
                } catch (err) {
                    console.error('[FOIL] getImageData failed (CORS?):', err.message, '— image:', img.src);
                    // No mask = foil shows on entire image
                }
            };

            if (img.complete && img.naturalWidth > 0) {
                setup();
            } else {
                img.addEventListener('load', setup);
            }
        });
    }

    // ---- COPY EMAIL BUTTON ----
    function initCopyEmail() {
        const btns = document.querySelectorAll('.copy-email-btn');
        if (!btns.length) return;

        btns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const email = btn.getAttribute('data-email');
                navigator.clipboard.writeText(email).then(() => {
                    btn.classList.add('copying');
                    setTimeout(() => {
                        btn.classList.remove('copying');
                        btn.classList.add('copied');
                        setTimeout(() => btn.classList.remove('copied'), 2000);
                    }, 180);
                });
            });
        });
    }

    // ---- FOIL TEXT MOUSE TRACKING ----
    function initFoilText() {
        // 1) Header "NO JOKE & PURE SKILLS": foil always visible, moves only on hover
        const headerFoil = document.querySelector('.header-title .foil-text');
        if (headerFoil) {
            headerFoil.addEventListener('mousemove', (e) => {
                const rect = headerFoil.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 80;
                headerFoil.style.setProperty('--foil-x', x + '%');
            });
        }

        // 2) Dirlo title: same as header — foil always visible, moves on hover
        const dirloFoil = document.querySelector('.dirlo-title-big.foil-text');
        if (dirloFoil) {
            dirloFoil.addEventListener('mousemove', (e) => {
                const rect = dirloFoil.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 80;
                dirloFoil.style.setProperty('--foil-x', x + '%');
            });
        }

        // 3) Modal titles: foil appears on hover, moves with mouse, hides on leave
        document.querySelectorAll('.modal-title.foil-text').forEach((el) => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 80;
                el.style.setProperty('--foil-x', x + '%');
            });
        });
    }

    // ---- INIT ----
    document.addEventListener('DOMContentLoaded', () => {
        initScrollReveal();
        initCardTilt();
        initModals();
        initHeroArrow();
        initParallax();
        initFoilMasks();
        initFoilText();
        initCopyEmail();
    });
})();
