// Evento que se ejecuta cuando el DOM está completamente cargado
document.addEventListener('DOMContentLoaded', () => {
  initializeSavedCredentials();
  setupLoginForm();
  setupDashboardPage();
});

/**
 * Inicializa las credenciales por defecto y las guarda en localStorage
 * Credenciales: admin@gmail.com / 123456
 * Esto permite que el usuario pueda iniciar sesión sin crear una cuenta
 */
function initializeSavedCredentials() {
  const defaultUser = 'admin@gmail.com';
  const defaultPassword = '123456';

  localStorage.setItem('savedUser', defaultUser);
  localStorage.setItem('savedPassword', defaultPassword);
}

/**
 * Configura los eventos del formulario de login
 * Vincula el submit del formulario y el clic del botón al handler de login
 */
function setupLoginForm() {
  const loginForm = document.getElementById('loginForm');
  const loginButton = document.getElementById('loginButton');
  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      handleLogin();
    });
  }

  if (loginButton) {
    loginButton.addEventListener('click', (event) => {
      event.preventDefault();
      handleLogin();
    });
  }
}

/**
 * Maneja la validación y autenticación del login
 * Verifica que los campos no estén vacíos
 * Compara el usuario y contraseña con los datos guardados en localStorage
 * Si son correctos, redirige al dashboard; si no, muestra un error
 */
function handleLogin() {
  const emailInput = document.getElementById('emailInput');
  const passwordInput = document.getElementById('passwordInput');
  const email = emailInput?.value.trim();
  const password = passwordInput?.value.trim();

  if (!email || !password) {
    showStatus('warning', 'Los campos usuario y contraseña no pueden estar vacíos.');
    updateLogo('warning');
    return;
  }

  const savedUser = localStorage.getItem('savedUser');
  const savedPassword = localStorage.getItem('savedPassword');

  if (email === savedUser && password === savedPassword) {
    localStorage.setItem('isLoggedIn', 'true');
    window.location.href = 'dashboard.html';
    return;
  }

  showStatus('danger', 'Error en la autenticación. Usuario o contraseña incorrectos.');
  updateLogo('error');
}

/**
 * Muestra un mensaje de estado/alerta en la página
 * El tipo define el color de la alerta (warning, danger, success, etc.)
 * Crea una alerta Bootstrap con opción de cerrar
 * @param {string} type - Tipo de alerta (warning, danger, success, info)
 * @param {string} message - Mensaje a mostrar
 */
function showStatus(type, message) {
  const statusMessage = document.getElementById('statusMessage');
  if (!statusMessage) return;

  statusMessage.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
}

/**
 * Actualiza el ícono/logo según el estado del login
 * 'error': Muestra un ícono de advertencia en rojo
 * 'warning': Muestra un ícono de alerta en amarillo
 * Por defecto: Muestra un ícono de perfil en azul
 * @param {string} state - Estado para determinar qué ícono mostrar
 */
function updateLogo(state) {
  const logo = document.getElementById('loginLogo');
  if (!logo) return;

  logo.className = 'display-1';
  if (state === 'error') {
    logo.classList.add('bi', 'bi-exclamation-triangle-fill', 'text-danger');
  } else if (state === 'warning') {
    logo.classList.add('bi', 'bi-exclamation-circle-fill', 'text-warning');
  } else {
    logo.classList.add('bi', 'bi-person-circle', 'text-primary');
  }
}

/**
 * Configura la página del dashboard
 * Verifica si el usuario está autenticado (isLoggedIn en localStorage)
 * Si no está autenticado, redirige al login
 * Si está autenticado, muestra un saludo con el nombre del usuario
 * Configura el botón de logout
 * Inicializa la tarjeta de estado con las transformaciones de Goku
 */
function setupDashboardPage() {
  const dashboardTitle = document.getElementById('dashboardTitle');
  if (!dashboardTitle) return;

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  if (!isLoggedIn) {
    window.location.href = 'index.html';
    return;
  }

  const savedUser = localStorage.getItem('savedUser') || 'Usuario';
  dashboardTitle.textContent = `Bienvenido, ${savedUser}`;
  const logoutButton = document.getElementById('logoutButton');
  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      localStorage.removeItem('isLoggedIn');
      window.location.href = 'index.html';
    });
  }

  initializeStateCard();
}

/**
 * Inicializa la tarjeta interactiva de estado (transformaciones de Goku)
 * Comienza con un valor de 15
 * Cada clic en el botón resta 1 al valor
 * Cuando llega a 0, reinicia a 15
 * El valor determina qué forma de Goku se muestra
 */
function initializeStateCard() {
  const actionButton = document.getElementById('actionButton');
  if (!actionButton) return;

  const state = { value: 15 };
  updateStateDisplay(state.value);

  actionButton.addEventListener('click', () => {
    state.value -= 1;
    if (state.value <= 0) {
      state.value = 15;
    }
    updateStateDisplay(state.value);
  });
}

/**
 * Actualiza la visualización de la tarjeta según el valor de estado
 * Maneja tres formas de Goku según el rango de valores:
 * 
 * Valor 11-15: Goku Base (PRIMARIA - Azul)
 *   - Color: Azul primario
 *   - Descripción: Sin problemas
 * 
 * Valor 6-10: Goku Super Saiyajin (ADVERTENCIA - Amarillo)
 *   - Color: Amarillo/Warning
 *   - Descripción: Se utilizan grandes cantidades de energía
 * 
 * Valor 1-5: Goku Super Saiyajin Dios (PELIGRO - Rojo)
 *   - Color: Rojo/Danger
 *   - Descripción: Energía crítica
 * 
 * @param {number} value - Valor numérico que determina la forma y estado
 */
function updateStateDisplay(value) {
  const actionButton = document.getElementById('actionButton');
  const stateCard = document.getElementById('stateCard');
  const header = document.getElementById('cardHeader');
  const img = document.getElementById('cardImage');
  const title = document.getElementById('cardTitle');
  const description = document.getElementById('cardDescription');
  const footer = document.getElementById('cardFooter');

  if (!actionButton || !stateCard || !header || !img || !title || !description || !footer) return;

  // Actualiza el texto del botón y el pie de la tarjeta con el valor actual
  actionButton.textContent = `Presióname ${value}`;
  footer.textContent = `${value}`;

  stateCard.className = 'card shadow-sm';

  if (value >= 11) {
    // FORMA 1: Goku Base - Verde/Primario
    actionButton.className = 'btn btn-primary mb-4';
    stateCard.classList.add('text-bg-primary');
    header.textContent = 'Goku Base';
    img.src = 'https://sm.ign.com/ign_latam/news/d/dragon-bal/dragon-ball-fighterzs-next-dlc-includes-base-goku-and-base-v_qb63.jpg';
    img.alt = 'Face inicial';
    title.textContent = 'Sin problemas, mantiene toda su energia';
    description.textContent = 'Esta es la forma base de Goku.';
  } else if (value >= 6) {
    // FORMA 2: Goku Super Saiyajin - Amarillo/Warning
    actionButton.className = 'btn btn-warning mb-4';
    stateCard.classList.add('text-bg-warning');
    header.textContent = 'Goku Super Saiyajin';
    img.src = 'https://inperfecto.com.mx/wp-content/uploads/2021/08/dragon-ball-z-dragonball-san-goku-wallpaper.jpg';
    img.alt = 'Fase de precaución';
    title.textContent = 'Advertencia, se utilizan grandes cantidades de energia';
    description.textContent = 'Esta es la face super saiyajin de goku en la cual utiliza grandes cantidades de energia.';
  } else {
    // FORMA 3: Goku Super Saiyajin Dios - Rojo/Danger (Crítico)
    actionButton.className = 'btn btn-danger mb-4';
    stateCard.classList.add('text-bg-danger');
    header.textContent = 'Goku Super Saiyajin Fase Dios';
    img.src = 'https://depor.com/resizer/v2/B35WNLM7UJGIJNOWQFDO3UPY34.jpg?auth=be1112f8e430a14140c4076e79f0fea1f824247299f1c23cd8d4697561e76b77&width=1920&height=1080&quality=90&smart=true';
    img.alt = 'Zona crítica';
    title.textContent = 'Ya se agotan las reservas';
    description.textContent = 'Esta es la fase super saiyajin dios de Goku en la cual si agota su energia regresara a su forma base.';
  }
}