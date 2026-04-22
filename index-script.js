document.addEventListener('DOMContentLoaded', function() {
    
    // ===== NAVEGACIÓN ENTRE SECCIONES =====
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');

    navButtons.forEach((btn) => {
        btn.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            
            // Remover active de todos los botones
            navButtons.forEach(b => b.classList.remove('active'));
            // Agregar active al botón clickeado
            this.classList.add('active');

            // Ocultar todas las secciones
            sections.forEach(s => s.classList.remove('active'));
            // Mostrar la sección correspondiente
            document.getElementById(targetSection).classList.add('active');
        });
    });

    // ===== FUNCIÓN DE BÚSQUEDA =====
    function setupSearch(inputId, gridId) {
        const searchInput = document.getElementById(inputId);
        const gamesGrid = document.getElementById(gridId);
        
        if (!searchInput || !gamesGrid) return;

        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            const gridItems = gamesGrid.querySelectorAll('.grid-item');

            gridItems.forEach(item => {
                const itemName = item.getAttribute('data-name');
                
                if (searchTerm === '' || itemName.includes(searchTerm)) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    }

    // Setup búsqueda para cada sección
    setupSearch('searchInput', 'gamesGrid');
    setupSearch('searchInputJuegos', 'gamesGridJuegos');
    setupSearch('searchInputProgramas', 'gamesGridProgramas');

    // ===== MODAL MERCADO PAGO =====
    const mercadopagoBtn = document.getElementById('mercadopagoBtn');
    const modalOverlay = document.getElementById('modalOverlay');

    if (mercadopagoBtn && modalOverlay) {
        mercadopagoBtn.addEventListener('click', function() {
            modalOverlay.classList.add('active');
        });

        modalOverlay.addEventListener('click', function() {
            modalOverlay.classList.remove('active');
        });
    }

});