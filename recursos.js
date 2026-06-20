// ========== MENÚ HAMBURGUESA ==========
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Cerrar menú al hacer click en un link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ========== FORMULARIO CV ==========
const cvForm = document.getElementById('cvForm');
const cvFile = document.getElementById('cvFile');
const fileLabel = document.getElementById('fileLabel');

cvFile.addEventListener('change', (e) => {
    if (e.target.files[0]) {
        fileLabel.textContent = e.target.files[0].name;
    }
});

cvForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombreCV').value;
    const email = document.getElementById('emailCV').value;

    if (!nombre || !email) {
        alert('⚠️ Por favor complete nombre y email');
        return;
    }

    alert('✅ CV enviado correctamente - Gracias ' + nombre);
    console.log('CV enviado:', nombre, email);
    cvForm.reset();
    fileLabel.textContent = 'Adjuntar CV (PDF, máx. 5MB)';
});

// ========== FORMULARIO SUSCRIBITE ==========
const suscribiteForm = document.getElementById('suscribiteForm');

suscribiteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('emailSub').value;

    if (!email) {
        alert('⚠️ Ingrese un correo electrónico');
        return;
    }

    alert('✅ ¡Gracias por suscribirte!');
    console.log('Suscrito:', email);
    suscribiteForm.reset();
});

// ========== FORMULARIO CONTACTO ==========
const contactoForm = document.getElementById('contactoForm');

contactoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombreC').value;
    const email = document.getElementById('emailC').value;
    const asunto = document.getElementById('asuntoC').value;
    const mensaje = document.getElementById('mensajeC').value;

    if (!nombre || !email || !asunto || !mensaje) {
        alert('⚠️ Complete todos los campos del formulario');
        return;
    }

    alert('✅ Mensaje enviado - Te responderemos pronto, ' + nombre);
    console.log('Mensaje de:', nombre, '- Asunto:', asunto);
    contactoForm.reset();
});