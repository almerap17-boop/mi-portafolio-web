/* ==========================================================
   SISTEMA DE RETORNO (SCROLL TO TOP) - NIVEL SENIOR
   Optimización: Animación Fluida y Control de Opacidad
   ========================================================== */

$(document).ready(function(){

	// --- INICIALIZACIÓN ---
	// Ocultamos el botón al cargar la página si estamos en el top
	$('.ir-arriba').hide();

	// --- LÓGICA DE VISIBILIDAD (SCROLL) ---
	$(window).scroll(function(){
		// Si el usuario baja más de 300px, mostramos el botón
		if( $(this).scrollTop() > 300 ){
			$('.ir-arriba').fadeIn(300); // Aparece suavemente
		} else {
			$('.ir-arriba').fadeOut(300); // Desaparece suavemente
		}
	});

	// --- ACCIÓN DE RETORNO ---
	$('.ir-arriba').click(function(e){
		e.preventDefault(); // Evitamos saltos bruscos del navegador

		// Animación Senior: Scroll suave hacia la posición 0
		$('body, html').animate({
			scrollTop: '0px'
		}, 600); // 600ms es el estándar para una sensación premium
	});

});