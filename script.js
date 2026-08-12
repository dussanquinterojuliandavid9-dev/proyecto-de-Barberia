// Elementos del DOM
const btnIniciar = document.getElementById('btnIniciar');
const btnCrear = document.getElementById('btnCrear');
const formIniciar = document.getElementById('formIniciar');
const formCrear = document.getElementById('formCrear');
const cerrarIniciar = document.getElementById('cerrarIniciar');
const cerrarCrear = document.getElementById('cerrarCrear');
const botonesPrincipales = document.getElementById('botonesPrincipales');

// Mostrar formulario Iniciar Sesión
btnIniciar.addEventListener('click', () => {
    formCrear.classList.remove('activo');
    formIniciar.classList.add('activo');
    botonesPrincipales.style.display = 'none';
});

// Mostrar formulario Crear Cuenta
btnCrear.addEventListener('click', () => {
    formIniciar.classList.remove('activo');
    formCrear.classList.add('activo');
    botonesPrincipales.style.display = 'none';
});

// Cerrar formularios y volver a botones
cerrarIniciar.addEventListener('click', () => {
    formIniciar.classList.remove('activo');
    botonesPrincipales.style.display = 'flex';
});

cerrarCrear.addEventListener('click', () => {
    formCrear.classList.remove('activo');
    botonesPrincipales.style.display = 'flex';
});

// Prevenir envío y mostrar mensaje (Iniciar Sesión)
formIniciar.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('✅ Iniciando sesión... (aquí conectas con tu servidor)');
});

// Prevenir envío y mostrar mensaje (Crear Cuenta)
formCrear.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('✅ Cuenta creada... (aquí guardas los datos)');
});