/* ==========================================================
   PROTECCIÓN DE PROPIEDAD INTELECTUAL - ALMER ACUÑA
   Protocolo: Anti-Selección de Texto (Copy-Protection)
   ========================================================== */

$(document).ready(function() {
    /**
     * Bloqueo mediante JavaScript para navegadores antiguos
     * y como capa de respaldo operativa.
     */
    const deshabilitarSeleccion = (e) => {
        if (typeof e.onselectstart !== "undefined") {
            return false;
        } else {
            return false;
        }
    };

    document.onselectstart = deshabilitarSeleccion;

    /**
     * Refuerzo de Capa Senior vía CSS dinámico:
     * Esto asegura que el cursor no cambie a modo 'texto' y
     * previene la selección nativa en motores Webkit y Gecko.
     */
    $('body').css({
        '-webkit-user-select': 'none',
        '-moz-user-select': 'none',
        '-ms-user-select': 'none',
        'user-select': 'none'
    });

    /**
     * Excepción de accesibilidad (Opcional):
     * Permite que los campos de formulario sigan siendo editables.
     */
    $('input, textarea').css({
        '-webkit-user-select': 'text',
        '-moz-user-select': 'text',
        '-ms-user-select': 'text',
        'user-select': 'text'
    });
});