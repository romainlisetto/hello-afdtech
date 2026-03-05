/* ============================================
   AFD.TECH — Dashboard Interactions
   ============================================ */

(function () {
  'use strict';

  // Header scroll effect
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.style.borderBottomColor = 'rgba(161, 0, 255, 0.1)';
      } else {
        header.style.borderBottomColor = 'rgba(255, 255, 255, 0.06)';
      }
    });
  }
})();
