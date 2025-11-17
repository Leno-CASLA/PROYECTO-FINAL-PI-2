/* --- Ejecuta cuando el DOM está completamente cargado --- */
document.addEventListener('DOMContentLoaded', () => {

    console.log("¡EcoVaso ha cargado! El DOM está listo para la interacción.");

    /* Obtiene el formulario de contacto y el mensaje de éxito */
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('mensajeExito');

    /* Verifica que ambos elementos existan (solo en contacto.html) */
    if (contactForm && successMessage) {

        /* Evento de envío del formulario */
        contactForm.addEventListener('submit', (event) => {

            event.preventDefault();  // Previene refresh de página

            /* Oculta el formulario */
            contactForm.style.display = 'none';

            /* Muestra mensaje de éxito */
            successMessage.style.display = 'block';

            console.log("Formulario de contacto simulado y mensaje de éxito mostrado.");
        });
    }
});
