/**
 * CuchoStore — script.js
 * Validaciones y comportamiento del formulario de registro.
 *
 * Principios aplicados:
 *  - 'use strict' para evitar errores silenciosos
 *  - Separación de responsabilidades: cada función hace una sola cosa
 *  - Validación en blur (al salir del campo) + revalidación en input
 *  - Validación completa al intentar enviar
 *  - Accesibilidad: aria-live en errores, foco en primer campo inválido
 */

'use strict';

/* ═══════════════════════════════════════════════
   UTILIDADES
═══════════════════════════════════════════════ */

/**
 * Atajo para document.getElementById
 * @param {string} id
 * @returns {HTMLElement|null}
 */
const $ = (id) => document.getElementById(id);

/**
 * Muestra un mensaje de error en el campo indicado.
 * Agrega clases CSS y hace visible el span de error.
 *
 * @param {string} fieldId  - ID del <input>
 * @param {string} message  - Mensaje a mostrar
 */
function showError(fieldId, message) {
  const input = $(fieldId);
  const errorEl = $(`${fieldId}-err`);
  if (!input || !errorEl) return;

  input.classList.add('is-invalid');
  input.classList.remove('is-valid');
  errorEl.textContent = message;
  errorEl.classList.add('visible');
}

/**
 * Limpia el estado de error de un campo.
 *
 * @param {string} fieldId
 */
function clearError(fieldId) {
  const input = $(fieldId);
  const errorEl = $(`${fieldId}-err`);
  if (!input || !errorEl) return;

  input.classList.remove('is-invalid');
  errorEl.textContent = '';
  errorEl.classList.remove('visible');
}

/**
 * Marca un campo como válido visualmente.
 *
 * @param {string} fieldId
 */
function markValid(fieldId) {
  const input = $(fieldId);
  if (!input) return;
  input.classList.remove('is-invalid');
  input.classList.add('is-valid');
}


/* ═══════════════════════════════════════════════
   REGLAS DE VALIDACIÓN
   Cada función recibe el valor del campo y
   retorna null si es válido, o un string con
   el mensaje de error si no lo es.
═══════════════════════════════════════════════ */

const validators = {

  /**
   * Nombre: obligatorio, mínimo 2 letras, solo texto.
   */
  firstName(value) {
    const v = value.trim();
    if (!v) return 'El nombre es obligatorio.';
    if (v.length < 2) return 'El nombre debe tener al menos 2 caracteres.';
    if (!/^[a-zA-ZÀ-ÿ\s''-]+$/.test(v)) return 'El nombre solo puede contener letras.';
    return null;
  },

  /**
   * Apellido: mismas reglas que el nombre.
   */
  lastName(value) {
    const v = value.trim();
    if (!v) return 'El apellido es obligatorio.';
    if (v.length < 2) return 'El apellido debe tener al menos 2 caracteres.';
    if (!/^[a-zA-ZÀ-ÿ\s''-]+$/.test(v)) return 'El apellido solo puede contener letras.';
    return null;
  },

  /**
   * Email: obligatorio, formato estándar.
   */
  email(value) {
    const v = value.trim();
    if (!v) return 'El correo electrónico es obligatorio.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Ingresa un correo electrónico válido.';
    return null;
  },

  /**
   * Teléfono: opcional, solo dígitos/espacios/guiones.
   */
  phone(value) {
    const v = value.trim();
    if (!v) return null; // campo opcional
    if (!/^[\+]?[0-9\s\-]{7,15}$/.test(v)) return 'Ingresa un número de teléfono válido (7–15 dígitos).';
    return null;
  },

  /**
   * Fecha de nacimiento: obligatoria, el usuario debe tener al menos 13 años.
   */
  birthdate(value) {
    if (!value) return 'La fecha de nacimiento es obligatoria.';

    const birth = new Date(value);
    if (isNaN(birth.getTime())) return 'Fecha inválida.';

    const today = new Date();
    const ageMs = today - birth;
    const ageYears = ageMs / (1000 * 60 * 60 * 24 * 365.25);

    if (ageYears < 13) return 'Debes tener al menos 13 años para registrarte.';
    if (ageYears > 120) return 'La fecha de nacimiento ingresada no es válida.';

    return null;
  },

  /**
   * Contraseña: obligatoria, mínimo 8 caracteres,
   * al menos una mayúscula y un número.
   */
  password(value) {
    if (!value) return 'La contraseña es obligatoria.';
    if (value.length < 8) return 'La contraseña debe tener al menos 8 caracteres.';
    if (!/[A-Z]/.test(value)) return 'Incluye al menos una letra mayúscula.';
    if (!/[0-9]/.test(value)) return 'Incluye al menos un número.';
    return null;
  },

  /**
   * Confirmar contraseña: debe coincidir con password.
   */
  confirmPassword(value) {
    if (!value) return 'Debes confirmar tu contraseña.';
    const pwd = $('password');
    if (pwd && value !== pwd.value) return 'Las contraseñas no coinciden.';
    return null;
  },

  /**
   * Términos: el checkbox debe estar marcado.
   */
  terms() {
    const checkbox = $('terms');
    if (!checkbox || !checkbox.checked) return 'Debes aceptar los términos y condiciones.';
    return null;
  }
};


/* ═══════════════════════════════════════════════
   INDICADOR DE FUERZA DE CONTRASEÑA
═══════════════════════════════════════════════ */

/**
 * Calcula la "fuerza" de una contraseña en escala 0–5.
 * Criterios: longitud ≥8, longitud ≥12, mayúsculas,
 * números, caracteres especiales.
 *
 * @param {string} pwd
 * @returns {number} 0–5
 */
function calcStrength(pwd) {
  let score = 0;
  if (pwd.length >= 8)           score++;
  if (pwd.length >= 12)          score++;
  if (/[A-Z]/.test(pwd))         score++;
  if (/[0-9]/.test(pwd))         score++;
  if (/[^A-Za-z0-9]/.test(pwd))  score++;
  return score;
}

/** Datos visuales por nivel de fuerza */
const strengthLevels = [
  { pct: '0%',   color: 'transparent',  label: '' },
  { pct: '20%',  color: '#e74c3c',      label: 'Muy débil' },
  { pct: '40%',  color: '#e67e22',      label: 'Débil' },
  { pct: '60%',  color: '#f1c40f',      label: 'Moderada' },
  { pct: '80%',  color: '#2ecc71',      label: 'Fuerte' },
  { pct: '100%', color: '#27ae60',      label: 'Muy fuerte' },
];

/**
 * Actualiza la barra visual y la etiqueta de fuerza.
 *
 * @param {string} pwd
 */
function updateStrength(pwd) {
  const fill       = $('strengthFill');
  const labelEl    = $('pwd-strength-label');
  const progressEl = fill?.parentElement;
  if (!fill || !labelEl) return;

  const score = pwd ? calcStrength(pwd) : 0;
  const level = strengthLevels[score] ?? strengthLevels[0];

  fill.style.width      = level.pct;
  fill.style.background = level.color;
  labelEl.textContent   = pwd ? `Seguridad: ${level.label}` : '';

  if (progressEl) {
    progressEl.setAttribute('aria-valuenow', score * 20);
  }
}


/* ═══════════════════════════════════════════════
   TOGGLE DE VISIBILIDAD DE CONTRASEÑA
═══════════════════════════════════════════════ */

/**
 * Alterna entre tipo "password" y "text" en el input
 * y cambia el ícono de Font Awesome.
 *
 * @param {string} inputId - ID del <input>
 * @param {string} btnId   - ID del <button> toggle
 * @param {string} iconId  - ID del <i> dentro del botón
 */
function setupPwdToggle(inputId, btnId, iconId) {
  const btn   = $(btnId);
  const input = $(inputId);
  const icon  = $(iconId);
  if (!btn || !input || !icon) return;

  btn.addEventListener('click', () => {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';

    // Alternar ícono de Font Awesome
    icon.classList.toggle('fa-eye',        !isPassword);
    icon.classList.toggle('fa-eye-slash',   isPassword);

    // Actualizar aria-label para accesibilidad
    btn.setAttribute(
      'aria-label',
      isPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
    );
  });
}


/* ═══════════════════════════════════════════════
   VALIDACIÓN EN TIEMPO REAL
   Valida al perder el foco (blur) y revalida
   mientras el usuario escribe si el campo ya
   fue marcado como inválido.
═══════════════════════════════════════════════ */

/**
 * Configura los eventos de validación para un campo de texto/email/etc.
 *
 * @param {string} fieldId
 */
function attachFieldValidation(fieldId) {
  const input = $(fieldId);
  const validate = validators[fieldId];
  if (!input || !validate) return;

  // Validar al perder el foco
  input.addEventListener('blur', () => {
    const error = validate(input.value);
    if (error) showError(fieldId, error);
    else { clearError(fieldId); markValid(fieldId); }
  });

  // Limpiar error mientras escribe (si ya fue marcado)
  input.addEventListener('input', () => {
    if (input.classList.contains('is-invalid')) {
      const error = validate(input.value);
      if (!error) { clearError(fieldId); markValid(fieldId); }
    }
  });
}


/* ═══════════════════════════════════════════════
   ENVÍO DEL FORMULARIO
═══════════════════════════════════════════════ */

/**
 * Valida todos los campos del formulario.
 * Muestra errores en los inválidos y retorna
 * true si todo es correcto, false si hay errores.
 *
 * @returns {boolean}
 */
function validateAll() {
  const textFields = ['firstName', 'lastName', 'email', 'phone', 'birthdate', 'password', 'confirmPassword'];
  let isValid = true;

  textFields.forEach((id) => {
    const input = $(id);
    const validate = validators[id];
    if (!input || !validate) return;

    const error = validate(input.value);
    if (error) {
      showError(id, error);
      isValid = false;
    } else {
      clearError(id);
      markValid(id);
    }
  });

  // Validar términos (checkbox especial)
  const termsError = validators.terms();
  if (termsError) {
    showError('terms', termsError);
    isValid = false;
  } else {
    clearError('terms');
  }

  return isValid;
}

/**
 * Simula el envío del formulario (en producción esto
 * sería un fetch/XHR a la URL del action).
 *
 * @param {HTMLFormElement} form
 */
function simulateSubmit(form) {
  const btn = $('submitBtn');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Creando cuenta…';
  }

  // Simular latencia de red (1.5 s)
  setTimeout(() => {
    form.style.display = 'none';

    const successEl = $('successState');
    if (successEl) {
      successEl.removeAttribute('hidden');
      successEl.classList.add('show');
    }
  }, 1500);
}


/* ═══════════════════════════════════════════════
   INICIALIZACIÓN
   Todo se ejecuta cuando el DOM está listo.
═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Validación en tiempo real para cada campo ── */
  ['firstName', 'lastName', 'email', 'phone', 'birthdate', 'password', 'confirmPassword']
    .forEach(attachFieldValidation);

  /* ── 2. Indicador de fuerza de contraseña ── */
  const pwdInput = $('password');
  if (pwdInput) {
    pwdInput.addEventListener('input', () => updateStrength(pwdInput.value));
  }

  /* ── 3. Toggle de visibilidad de contraseñas ── */
  setupPwdToggle('password',        'pwdToggle',  'pwdIcon');
  setupPwdToggle('confirmPassword', 'pwdToggle2', 'pwdIcon2');

  /* ── 4. Validación al enviar el formulario ── */
  const form = $('registerForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    // Siempre prevenir el envío nativo para controlarlo con JS
    event.preventDefault();

    const ok = validateAll();

    if (!ok) {
      // Mover el foco al primer campo con error para accesibilidad
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Si todo es válido, simular el envío
    simulateSubmit(form);
  });

});
