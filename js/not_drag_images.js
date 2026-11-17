/* ==========================================================
   PROTECCIÓN DE ACTIVOS DIGITALES - INTERNAUTAS DEL SABER
   Protocolo: Anti-Drag (Evita el arrastre de imágenes)
   ========================================================== */

$(document).ready(function() {
    /**
     * Usamos delegación de eventos en el 'body' para asegurar que 
     * las imágenes cargadas dinámicamente por Muuri o scripts 
     * externos también estén protegidas.
     */
    $('body').on('dragstart', 'img', function(event) {
        event.preventDefault();
    });

    /**
     * Refuerzo de Capa Senior: Deshabilitar el guardado rápido 
     * en dispositivos táctiles (iOS/Android).
     */
    $('img').css({
        '-webkit-touch-callout': 'none',
        '-webkit-user-drag': 'none'
    });
});