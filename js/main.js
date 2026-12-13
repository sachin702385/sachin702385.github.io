document.addEventListener('DOMContentLoaded', () => {
  // 1. Interactive Project Domain Filter
  const filterButtons = document.querySelectorAll('#projectFilters .filter-btn');
  const projectItems = document.querySelectorAll('#projectsGrid .project-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('btn-primary', 'active');
        b.classList.add('btn-outline-primary');
      });
      btn.classList.remove('btn-outline-primary');
      btn.classList.add('btn-primary', 'active');

      const filter = btn.getAttribute('data-filter');
      projectItems.forEach((item) => {
        const cats = item.getAttribute('data-category').split(' ');
        if (filter === 'all' || cats.includes(filter)) {
          item.classList.remove('d-none');
        } else {
          item.classList.add('d-none');
        }
      });
    });
  });

  // 2. Screenshot Proof Modal Handler
  const proofButtons = document.querySelectorAll('.proof-btn');
  const modalEl = document.getElementById('proofModal');
  if (modalEl && proofButtons.length > 0) {
    const proofModal = new bootstrap.Modal(modalEl);
    const modalTitle = document.getElementById('proofModalTitle');
    const modalImg = document.getElementById('proofModalImg');
    const modalCaption = document.getElementById('proofModalCaption');

    proofButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        modalTitle.textContent = btn.getAttribute('data-title') || 'Project Proof';
        modalImg.src = btn.getAttribute('data-img') || '';
        modalCaption.textContent = btn.getAttribute('data-caption') || '';
        proofModal.show();
      });
    });
  }
});
