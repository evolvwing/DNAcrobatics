(() => {
  function initializePublications() {
    const root = document.querySelector('[data-publications]');
    if (!root) return;

    const filters = root.querySelector('.pub-filter');
    const search = filters.querySelector('input');
    const year = filters.querySelector('select');
    const status = root.querySelector('[role="status"]');
    const clear = root.querySelector('.pub-status button');
    const normalize = text => text.normalize('NFKD').replace(/\p{M}/gu, '')
      .toLowerCase().replace(/[‐‑–—]/g, '-').replace(/[’‘]/g, "'").trim();
    const sections = Array.from(root.querySelectorAll('[data-year]'), section => ({
      section,
      entries: Array.from(section.querySelectorAll('.pub-item'), item => ({
        item,
        text: normalize(section.dataset.year + ' ' + item.textContent)
      }))
    }));
    const total = sections.reduce((n, group) => n + group.entries.length, 0);

    function applyFilters() {
      const terms = normalize(search.value).split(/\s+/).filter(Boolean);
      const active = Boolean(year.value || terms.length);
      let count = 0;
      for (const {section, entries} of sections) {
        const matchYear = !year.value || year.value === section.dataset.year;
        let visible = 0;
        for (const {item, text} of entries) {
          item.hidden = !matchYear || !terms.every(term => text.includes(term));
          if (!item.hidden) visible++;
        }
        section.hidden = !visible;
        count += visible;
      }
      clear.hidden = !active;
      status.textContent = !active ? total + ' publications'
        : count ? count + ' of ' + total + ' publications'
        : 'No matching publications';
    }
    search.addEventListener('input', applyFilters);
    year.addEventListener('change', applyFilters);
    clear.addEventListener('click', () => {
      search.value = '';
      year.value = '';
      applyFilters();
      search.focus();
    });
    window.addEventListener('pageshow', applyFilters);
    applyFilters();
    filters.hidden = false;
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePublications, {once: true});
  } else {
    initializePublications();
  }
})();
