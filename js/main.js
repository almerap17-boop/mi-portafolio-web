/* ==========================================================
   LÓGICA ESTRUCTURAL - ALMER ACUÑA PORTAFOLIO
   Navegación y comportamiento de interfaz
   ========================================================== */

$(document).ready(function () {
    // Ajuste sutil de sombra al hacer scroll sin alterar la paleta de color
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 40) {
            $('.navegacion').css('box-shadow', '0 6px 18px rgba(0, 0, 0, 0.25)');
        } else {
            $('.navegacion').css('box-shadow', '0 4px 12px rgba(0, 0, 0, 0.15)');
        }
    });
});
