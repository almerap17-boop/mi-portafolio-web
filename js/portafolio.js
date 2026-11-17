// Inicialización de Muuri
const grid = new Muuri('.grid', {
    layout: {
        fillGaps: false,
        rounding: false
    },
    layoutOnResize: true,
    layoutDuration: 400,
    layoutEasing: 'ease'
});

window.addEventListener('load', () => {
    // Refresco de seguridad para evitar que las imágenes se amontonen
    grid.refreshItems().layout();
    document.getElementById('grid').classList.add('imagenes-cargadas');

    // --- LÓGICA DE FILTRADO ---
    const enlaces = document.querySelectorAll('#categorias a');
    enlaces.forEach((elemento) => {
        elemento.addEventListener('click', (evento) => {
            evento.preventDefault();
            
            // UI: Cambiar clase activa
            enlaces.forEach((enlace) => enlace.classList.remove('activo'));
            evento.target.classList.add('activo');

            // Filtro: Usar el atributo data-categoria
            const categoria = evento.target.getAttribute('data-categoria');
            
            if (categoria === 'todos') {
                grid.filter('[data-categoria]');
            } else {
                grid.filter(`[data-categoria="${categoria}"]`);
            }
        });
    });

    // --- LÓGICA DEL OVERLAY (LIGHTBOX) ---
    const overlay = document.getElementById('overlay');
    const imgOverlay = document.querySelector('#overlay img');
    const descOverlay = document.querySelector('#overlay .descripcion');

    document.querySelectorAll('.grid .item img').forEach((elemento) => {
        elemento.addEventListener('click', () => {
            const ruta = elemento.getAttribute('src');
            // Obtener descripción desde el atributo data-descripcion del padre .item
            const descripcion = elemento.closest('.item').getAttribute('data-descripcion');
            
            overlay.classList.add('activo');
            imgOverlay.src = ruta;
            descOverlay.innerHTML = descripcion;
            
            // Bloqueo de scroll
            document.body.style.overflow = 'hidden';
        });
    });

    // Cerrar Popup
    const cerrarPopup = () => {
        overlay.classList.remove('activo');
        document.body.style.overflow = 'auto';
    };

    document.getElementById('btn-cerrar-popup').addEventListener('click', cerrarPopup);
    
    // Cerrar al hacer click fuera de la imagen
    overlay.addEventListener('click', (evento) => {
        if (evento.target.id === 'overlay') {
            cerrarPopup();
        }
    });
});

// Forzar reacomodo al cambiar tamaño de ventana (Giro de móvil)
window.addEventListener('resize', () => {
    grid.refreshItems().layout();
});