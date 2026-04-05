/* ============================================
   EL REY DE LOS TUTORIALES DE VIDEOJUEGOS
   JavaScript Principal
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Menu hamburguesa (mobile) ---
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');

  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      navList.classList.toggle('nav__list--open');
      navToggle.textContent = navList.classList.contains('nav__list--open') ? '✕' : '☰';
    });

    // Cerrar menu al hacer click en un enlace
    navList.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        navList.classList.remove('nav__list--open');
        navToggle.textContent = '☰';
      });
    });
  }

  // --- Filtros de categorias ---
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Quitar clase activa de todos
        filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
        // Añadir al pulsado
        btn.classList.add('filter-btn--active');

        const filter = btn.dataset.filter;

        // Filtrar tarjetas (cuando haya contenido real)
        const cards = document.querySelectorAll('.card[data-category]');
        cards.forEach(card => {
          if (filter === 'todos' || card.dataset.category === filter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // --- Efecto de escritura en consola (Easter egg) ---
  console.log('%c🎮 El Rey de los Tutoriales de Videojuegos',
    'font-size: 16px; color: #ffe156; font-weight: bold; text-shadow: 2px 2px #ff3131;');
  console.log('%c¡Hecho por Antonio Peque!',
    'font-size: 12px; color: #00e5ff;');

});
