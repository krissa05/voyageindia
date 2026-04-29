/* =============================================
   VoyageIndia — Destinations JS
   Region Filter
   ============================================= */

(function () {
  const tabs  = document.querySelectorAll('.filter-tab');
  const items = document.querySelectorAll('.dest-item[data-region]');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      items.forEach((item) => {
        if (filter === 'all' || item.dataset.region === filter) {
          item.classList.remove('hidden');
          // Re-trigger reveal if needed
          setTimeout(() => item.classList.add('visible'), 50);
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
})();
