/* ==========================================================
   LÓGICA ESTRUCTURAL - INTERNAUTAS DEL SABER
   Arquitectura: Control de Slideshow y Navegación Dinámica
   ========================================================== */

$(document).ready(function(){
    // --- VARIABLES DE CONTROL ---
    const imgItems = $('.slider li').length; // Total de imágenes
    let imgPos = 1;

    // --- INICIALIZACIÓN DEL SLIDESHOW ---
    // Agregamos paginación dinámica (bolitas) según el número de imágenes
    for(let i = 1; i <= imgItems; i++){
        $('.pagination').append('<li><span class="fa fa-circle"></span></li>');
    }

    // Estado inicial
    $('.slider li').hide(); 
    $('.slider li:first').show(); 
    $('.pagination li:first').css({'color': '#64ffda'}); // Color acento senior

    // --- EJECUCIÓN DE FUNCIONES ---
    $('.pagination li').click(pagination);
    $('.right span').click(nextSlider);
    $('.left span').click(prevSlider);

    // --- AUTOMATIZACIÓN (Opcional: Descomentar para slide automático) ---
    /*
    setInterval(function(){
        nextSlider();
    }, 5000); 
    */

    // --- DEFINICIÓN DE FUNCIONES ---

    function pagination(){
        const paginationPos = $(this).index() + 1;

        $('.slider li').hide();
        $(`.slider li:nth-child(${paginationPos})`).fadeIn();

        $('.pagination li').css({'color': '#858585'});
        $(this).css({'color': '#64ffda'});

        imgPos = paginationPos;
    }

    function nextSlider(){
        if( imgPos >= imgItems){ imgPos = 1; } 
        else { imgPos++; }

        $('.pagination li').css({'color': '#858585'});
        $(`.pagination li:nth-child(${imgPos})`).css({'color': '#64ffda'});

        $('.slider li').hide();
        $(`.slider li:nth-child(${imgPos})`).fadeIn();
    }

    function prevSlider(){
        if( imgPos <= 1){ imgPos = imgItems; } 
        else { imgPos--; }

        $('.pagination li').css({'color': '#858585'});
        $(`.pagination li:nth-child(${imgPos})`).css({'color': '#64ffda'});

        $('.slider li').hide();
        $(`.slider li:nth-child(${imgPos})`).fadeIn();
    }

    // --- COMPATIBILIDAD CON MENÚ HAMBURGUESA ---
    // Aseguramos que al hacer scroll el menú se mantenga sólido
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navegacion').css('background', 'rgba(2, 12, 27, 0.98)');
        } else {
            $('.navegacion').css('background', 'rgba(2, 12, 27, 0.95)');
        }
    });
});