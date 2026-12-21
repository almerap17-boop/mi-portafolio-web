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

function mostrarGrillaPortafolio() {
    const gridEl = document.getElementById('grid');
    grid.refreshItems().layout();
    if (gridEl) {
        gridEl.classList.add('imagenes-cargadas');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    mostrarGrillaPortafolio();
    setTimeout(mostrarGrillaPortafolio, 350);
});

window.addEventListener('load', () => {
    mostrarGrillaPortafolio();
    setTimeout(mostrarGrillaPortafolio, 250);

    // Reacomodar cuando termine de cargar cada imagen o video
    document.querySelectorAll('#grid img').forEach((img) => {
        if (!img.complete) {
            img.addEventListener('load', mostrarGrillaPortafolio, { once: true });
            img.addEventListener('error', mostrarGrillaPortafolio, { once: true });
        }
    });

    document.querySelectorAll('#grid video').forEach((vid) => {
        vid.addEventListener('loadedmetadata', mostrarGrillaPortafolio, { once: true });
    });

    // --- FILTRADO ---
    const enlaces = document.querySelectorAll('#categorias a');
    enlaces.forEach((elemento) => {
        elemento.addEventListener('click', (evento) => {
            evento.preventDefault();

            enlaces.forEach((enlace) => enlace.classList.remove('activo'));
            elemento.classList.add('activo');

            const categoria = elemento.getAttribute('data-categoria');

            if (!categoria || categoria === 'todos') {
                grid.filter(() => true);
            } else {
                grid.filter((item) => item.getElement().getAttribute('data-categoria') === categoria);
            }

            setTimeout(() => {
                grid.refreshItems().layout();
            }, 120);
        });
    });

    // --- OVERLAY (LIGHTBOX PARA IMÁGENES Y VIDEO) ---
    const overlay = document.getElementById('overlay');
    const contenedorImg = document.querySelector('#overlay .contenedor-img');
    const imgOverlay = document.querySelector('#overlay .contenedor-img img');
    const descOverlay = document.querySelector('#overlay .descripcion');

    if (!overlay || !contenedorImg || !descOverlay) return;

    let videoOverlay = document.getElementById('overlay-video');
    if (!videoOverlay) {
        videoOverlay = document.createElement('video');
        videoOverlay.id = 'overlay-video';
        videoOverlay.controls = true;
        videoOverlay.autoplay = true;
        videoOverlay.loop = true;
        videoOverlay.playsInline = true;
        videoOverlay.style.maxWidth = '100%';
        videoOverlay.style.maxHeight = '75vh';
        videoOverlay.style.borderRadius = '10px';
        videoOverlay.style.display = 'none';
        contenedorImg.appendChild(videoOverlay);
    }

    document.querySelectorAll('.grid .item').forEach((item) => {
        const contenido = item.querySelector('.item-contenido');
        if (!contenido) return;

        contenido.addEventListener('click', () => {
            const descripcion = item.getAttribute('data-descripcion') || '';
            const img = contenido.querySelector('img');
            const videoSource = contenido.querySelector('video source');

            if (videoSource && videoOverlay) {
                if (imgOverlay) imgOverlay.style.display = 'none';
                videoOverlay.src = videoSource.getAttribute('src');
                videoOverlay.style.display = 'block';
                videoOverlay.play().catch(() => {});
            } else if (img && imgOverlay) {
                videoOverlay.pause();
                videoOverlay.removeAttribute('src');
                videoOverlay.style.display = 'none';
                imgOverlay.src = img.getAttribute('src');
                imgOverlay.alt = img.getAttribute('alt') || 'Vista Previa';
                imgOverlay.style.display = 'block';
            }

            descOverlay.innerHTML = descripcion;
            overlay.classList.add('activo');
            document.body.style.overflow = 'hidden';
        });
    });

    const cerrarPopup = () => {
        overlay.classList.remove('activo');
        document.body.style.overflow = 'auto';
        if (videoOverlay) {
            videoOverlay.pause();
            videoOverlay.removeAttribute('src');
            videoOverlay.style.display = 'none';
        }
    };

    const btnCerrar = document.getElementById('btn-cerrar-popup');
    if (btnCerrar) {
        btnCerrar.addEventListener('click', cerrarPopup);
    }

    overlay.addEventListener('click', (evento) => {
        if (evento.target === overlay) {
            cerrarPopup();
        }
    });

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && overlay.classList.contains('activo')) {
            cerrarPopup();
        }
    });
});

// Reacomodo con debounce al cambiar tamaño de ventana o girar móvil
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        grid.refreshItems().layout();
    }, 150);
});
