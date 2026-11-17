/* ==========================================================
   SEGURIDAD DE CAPA DE CLIENTE - INTERNAUTAS DEL SABER
   Protocolo: Bloqueo de Menú Contextual (Anti-Copia)
   ========================================================== */

// Método Senior: Usar addEventListener para no sobreescribir otros eventos del DOM
document.addEventListener('contextmenu', function(event) {
    event.preventDefault();
}, false);

// Protección adicional para combinaciones de teclas de inspección (Opcional)
document.onkeydown = function(e) {
    // Bloquea F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
    if(e.keyCode == 123 || 
      (e.ctrlKey && e.shiftKey && (e.keyCode == 'I'.charCodeAt(0) || e.keyCode == 'J'.charCodeAt(0))) || 
      (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0))) {
        return false;
    }
};
