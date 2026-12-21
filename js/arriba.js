/* ==========================================================
   SISTEMA DE RETORNO (SCROLL TO TOP) - NIVEL SENIOR
   Optimización: Animación Fluida y Control de Opacidad
   ========================================================== */

$(function () {
    const $btn = $('.ir-arriba');
    if (!$btn.length) return;

    const actualizarVisibilidad = () => {
        if ($(window).scrollTop() > 300) {
            $btn.stop(true, true).fadeIn(250);
        } else {
            $btn.stop(true, true).fadeOut(250);
        }
    };

    $btn.hide();
    actualizarVisibilidad();

    $(window).on('scroll', actualizarVisibilidad);

    $btn.on('click', function (e) {
        e.preventDefault();
        $('html, body').stop(true).animate({ scrollTop: 0 }, 550);
    });
});
