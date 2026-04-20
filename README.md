# CuchoStore — Registro de Usuarios

Práctica completa de HTML, CSS y JavaScript que refuerza los fundamentos de formularios web, semántica, accesibilidad, SEO y separación de archivos.

---

## Estructura del proyecto

```
cuchostore/
├── index.html   ← Estructura HTML y semántica
├── style.css    ← Estilos y diseño visual
├── script.js    ← Validaciones y comportamiento
└── README.md    ← Este archivo
```

---

## 1. Separación de archivos

| Archivo | Responsabilidad |
|---|---|
| `index.html` | Estructura, contenido y semántica del documento |
| `style.css` | Presentación visual, colores, tipografía y responsive |
| `script.js` | Validaciones, interactividad y manejo de eventos |
| `README.md` | Documentación del proyecto |

**¿Por qué separar?**  
El principio de *separación de responsabilidades* (SoC) hace que el código sea más fácil de mantener, escalar y depurar. Cambiar el diseño no requiere tocar la lógica JS; agregar validaciones no rompe el HTML.

---

## 2. Semántica HTML

El proyecto usa **5 etiquetas semánticas** que aportan significado estructural al documento:

```html
<header>  → Encabezado con logo y navegación
<main>    → Contenido principal de la página
<aside>   → Panel lateral complementario (beneficios)
<section> → Bloque temático del formulario
<footer>  → Pie de página con links legales
```

Además se usan `<fieldset>` y `<legend>` para agrupar los radio buttons de género:

```html
<fieldset class="radio-fieldset" aria-describedby="gender-err">
  <legend class="field-label">
    <i class="fa-solid fa-venus-mars" aria-hidden="true"></i>
    Género
  </legend>
  <!-- radios aquí -->
</fieldset>
```

**¿Por qué importa?**  
Las etiquetas semánticas son interpretadas por los motores de búsqueda (Google), los lectores de pantalla (JAWS, NVDA) y los navegadores. Sin ellas, todo el contenido es texto plano sin jerarquía ni significado.

---

## 3. Tipos de inputs utilizados

El formulario incluye **7 tipos distintos de `<input>`**:

| # | Tipo | Campo | Propósito |
|---|---|---|---|
| ① | `type="text"` | Nombre | Texto libre con restricción de letras |
| ② | `type="text"` | Apellido | Ídem |
| ③ | `type="email"` | Correo | Validación de formato de email |
| ④ | `type="tel"` | Teléfono | Teclado numérico en móviles |
| ⑤ | `type="date"` | Fecha de nacimiento | Selector de calendario nativo |
| ⑥ | `type="radio"` | Género | Selección única entre opciones |
| ⑦ | `type="password"` | Contraseña / Confirmar | Ocultamiento de caracteres |
| ⑧ | `type="checkbox"` | Newsletter | Opción binaria opcional |
| ⑨ | `type="checkbox"` | Términos | Consentimiento obligatorio |

---

## 4. Atributos del formulario

### En `<form>`

```html
<form
  action="/api/register"
  method="POST"
  novalidate
>
```

| Atributo | Valor | Descripción |
|---|---|---|
| `action` | `/api/register` | URL a la que se envían los datos al hacer submit |
| `method` | `POST` | Envía los datos en el cuerpo de la petición HTTP (no en la URL como `GET`) |
| `novalidate` | — | Desactiva la validación nativa del navegador para usar la validación JS personalizada |

### En `<input>`

```html
<input
  type="text"
  id="firstName"
  name="firstName"
  required
  minlength="2"
  maxlength="40"
  autocomplete="given-name"
  aria-required="true"
  aria-describedby="firstName-err"
  title="Ingresa tu nombre (mínimo 2 caracteres)"
/>
```

| Atributo | Descripción |
|---|---|
| `required` | Marca el campo como obligatorio en el esquema HTML |
| `minlength="2"` | Longitud mínima permitida (complementada por JS) |
| `maxlength="40"` | Previene entradas excesivamente largas |
| `autocomplete` | Sugiere valores del historial del navegador / gestor de contraseñas |
| `title` | Tooltip al pasar el cursor; hint de uso correcto |
| `aria-required` | Informa a lectores de pantalla que el campo es obligatorio |
| `aria-describedby` | Vincula el campo con su mensaje de error para tecnologías de asistencia |

### Vinculación `<label>` ↔ `<input>`

```html
<!-- El atributo for del label debe coincidir con el id del input -->
<label for="email" class="field-label">
  Correo electrónico
</label>
<input
  type="email"
  id="email"
  name="email"
/>
```

Al hacer clic en el `<label>`, el foco se mueve automáticamente al `<input>` vinculado. Esto amplía el área clicable y es esencial para lectores de pantalla.

---

## 5. SEO

```html
<!-- Descripción visible en resultados de Google -->
<meta name="description" content="Crea tu cuenta en CuchoStore...">

<!-- Control de indexación por robots -->
<meta name="robots" content="index, follow">

<!-- Open Graph: controla la vista previa en redes sociales -->
<meta property="og:title" content="Registro — CuchoStore">
<meta property="og:description" content="...">
<meta property="og:type" content="website">

<!-- Idioma del documento -->
<html lang="es">

<!-- Título de la pestaña del navegador -->
<title>Crear cuenta — CuchoStore</title>
```

**Jerarquía de encabezados**

```
H1 → "Tu tienda, tus reglas."   (panel lateral, título principal)
H2 → "Crea tu cuenta"           (sección del formulario)
```

**¿Por qué importa?**  
Google usa `<title>` y `meta name="description"` para generar las vistas previas en los resultados de búsqueda. La jerarquía H1 → H2 ayuda a los rastreadores a entender la estructura del contenido y mejorar el posicionamiento.

---

## 6. Accesibilidad (a11y)

### `aria-label` en bloques sin texto visible

```html
<nav aria-label="Navegación principal">
<aside aria-label="Beneficios de unirse a CuchoStore">
<section aria-labelledby="register-title">
```

### `aria-live` en mensajes de error

```html
<span
  class="field-error"
  id="email-err"
  role="alert"
  aria-live="polite"
>
</span>
```

Cuando el contenido del `<span>` cambia (por JS), `aria-live="polite"` hace que el lector de pantalla lo anuncie en voz alta sin interrumpir al usuario.

### `aria-hidden` para contenido decorativo

```html
<!-- Íconos decorativos no aportan info extra -->
<i class="fa-solid fa-envelope" aria-hidden="true"></i>

<!-- El asterisco de campo requerido es visual -->
<span class="req-mark" aria-hidden="true" title="Campo obligatorio">*</span>
```

### Barra de fuerza de contraseña accesible

```html
<div
  role="progressbar"
  aria-valuenow="0"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-label="Indicador de fuerza de contraseña"
>
```

### Foco en el primer error al enviar

```javascript
const firstInvalid = form.querySelector('.is-invalid');
if (firstInvalid) firstInvalid.focus();
```

Si el formulario tiene errores, el foco se mueve automáticamente al primer campo inválido. Los usuarios de teclado o lector de pantalla pueden identificar y corregir el error sin perder el contexto.

---

## 7. Íconos con Font Awesome

Se usan íconos de **Font Awesome 6** (librería de referencia para desarrolladores), cargados vía CDN:

```html
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
  integrity="sha512-..."
  crossorigin="anonymous"
/>
```

Ejemplos de uso:

```html
<i class="fa-solid fa-user"           aria-hidden="true"></i>  <!-- Nombre -->
<i class="fa-solid fa-envelope"       aria-hidden="true"></i>  <!-- Email -->
<i class="fa-solid fa-lock"           aria-hidden="true"></i>  <!-- Contraseña -->
<i class="fa-solid fa-calendar-days"  aria-hidden="true"></i>  <!-- Fecha -->
<i class="fa-solid fa-truck-fast"     aria-hidden="true"></i>  <!-- Beneficio -->
```

Todos los íconos llevan `aria-hidden="true"` porque son decorativos; su información ya está transmitida por el texto adyacente.

---

## 8. Validaciones con JavaScript

El archivo `script.js` usa `'use strict'` y sigue una arquitectura simple y declarativa.

### Reglas como funciones puras

```javascript
const validators = {
  email(value) {
    if (!value.trim()) return 'El correo es obligatorio.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Correo inválido.';
    return null; // null = válido
  },
  // ...
};
```

Cada función recibe solo el valor del campo y devuelve `null` (válido) o un string con el mensaje de error. Son fáciles de testear de forma independiente.

### Validación en tiempo real

```javascript
// Al perder el foco: valida por primera vez
input.addEventListener('blur', () => {
  const error = validators[fieldId](input.value);
  if (error) showError(fieldId, error);
  else markValid(fieldId);
});

// Al escribir: solo si ya hay un error activo
input.addEventListener('input', () => {
  if (input.classList.contains('is-invalid')) {
    const error = validators[fieldId](input.value);
    if (!error) { clearError(fieldId); markValid(fieldId); }
  }
});
```

Se valida en `blur` (no durante la escritura) para no interrumpir al usuario. Se revalida en `input` para dar feedback de corrección inmediata.

### Validación al enviar

```javascript
form.addEventListener('submit', (event) => {
  event.preventDefault(); // prevenir siempre el envío nativo

  const ok = validateAll(); // valida todos los campos
  if (!ok) {
    document.querySelector('.is-invalid')?.focus(); // accesibilidad
    return;
  }
  simulateSubmit(form); // si todo es válido, enviar
});
```

> **Importante:** La validación del lado del cliente mejora la UX pero **no reemplaza la validación del servidor**. Es la primera línea de defensa para experiencia de usuario, no de seguridad.

### Indicador de fuerza de contraseña

```javascript
function calcStrength(pwd) {
  let score = 0;
  if (pwd.length >= 8)           score++; // longitud básica
  if (pwd.length >= 12)          score++; // longitud buena
  if (/[A-Z]/.test(pwd))         score++; // mayúsculas
  if (/[0-9]/.test(pwd))         score++; // números
  if (/[^A-Za-z0-9]/.test(pwd))  score++; // caracteres especiales
  return score; // 0 a 5
}
```

---

## 9. CSS: buenas prácticas

### Variables CSS (Custom Properties)

```css
:root {
  --accent:    #c94b1e;
  --font-head: 'Fraunces', Georgia, serif;
  --radius:    12px;
}
```

Permite cambiar toda la paleta o tipografía editando un solo bloque.

### Estados visuales de los campos

```css
.field-input:focus    { border-color: var(--accent); box-shadow: 0 0 0 3px ...; }
.field-input.is-invalid { border-color: var(--error); background: var(--error-lt); }
.field-input.is-valid   { border-color: var(--success); }
```

El usuario sabe el estado de cada campo de un vistazo.

### Diseño responsivo con Grid y media queries

```css
.page-layout {
  display: grid;
  grid-template-columns: 380px 1fr; /* Desktop */
}

@media (max-width: 820px) {
  .page-layout { grid-template-columns: 1fr; } /* Móvil */
  .side-panel  { display: none; }
}
```

---

## Resumen de buenas prácticas

| Categoría | Técnica aplicada |
|---|---|
| **Separación** | 4 archivos: HTML, CSS, JS, README |
| **Semántica** | `<header>`, `<main>`, `<aside>`, `<section>`, `<footer>`, `<fieldset>` |
| **Formulario** | `action`, `method="POST"`, `required`, `minlength`, `autocomplete` |
| **Vinculación** | `<label for>` ↔ `<input id>` en todos los campos |
| **Inputs** | 7 tipos distintos: text, email, tel, date, password, radio, checkbox |
| **SEO** | `<title>`, meta description, robots, Open Graph, jerarquía H1→H2, `lang` |
| **Accesibilidad** | `aria-label`, `aria-describedby`, `aria-required`, `aria-live`, `role="alert"`, `aria-hidden` |
| **Íconos** | Font Awesome 6 con `aria-hidden="true"` en todos |
| **Validación JS** | Funciones puras, blur + input, validateAll() al submit, foco en primer error |
| **CSS** | Custom properties, Grid responsivo, estados visuales de campos |

---

*Proyecto educativo — CuchoStore 2025.*
