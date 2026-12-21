/* ==========================================================
   LÓGICA ESTRUCTURAL - ALMER ACUÑA PORTAFOLIO
   Navegación, filtro de habilidades y comportamiento de interfaz
   ========================================================== */

$(function () {
    const $nav = $('.navegacion');

    $(window).on('scroll', function () {
        $nav.toggleClass('navegacion--scrolled', $(this).scrollTop() > 40);
    });

    $('.skill-tab').on('click', function () {
        const $tab = $(this);
        const cat = String($tab.data('skill-cat') || 'all');

        $('.skill-tab').removeClass('activo').attr('aria-selected', 'false');
        $tab.addClass('activo').attr('aria-selected', 'true');

        if (cat === 'all') {
            $('.skill-group-card').removeClass('oculto');
            return;
        }

        $('.skill-group-card').each(function () {
            const $card = $(this);
            $card.toggleClass('oculto', String($card.data('skill-cat')) !== cat);
        });
    });
});
