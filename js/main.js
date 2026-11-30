/* ==========================================================
   LÓGICA ESTRUCTURAL - ALMER ACUÑA PORTAFOLIO
   Navegación, filtro de habilidades y comportamiento de interfaz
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

    // Filtro interactivo de habilidades por categoría
    $('.skill-tab').on('click', function () {
        const cat = $(this).data('skill-cat');

        $('.skill-tab').removeClass('activo');
        $(this).addClass('activo');

        if (cat === 'all') {
            $('.skill-group-card').removeClass('oculto');
        } else {
            $('.skill-group-card').each(function () {
                if ($(this).data('skill-cat') === cat) {
                    $(this).removeClass('oculto');
                } else {
                    $(this).addClass('oculto');
                }
            });
        }
    });
});
