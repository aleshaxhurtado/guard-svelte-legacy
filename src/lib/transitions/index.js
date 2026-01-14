// ========================================
// Transitions - Animaciones de pantalla
// ========================================
// Uso: import { fadeIn, slideLeft, ... } from '@lib/transitions';
//      <div transition:fadeIn>...</div>
//      <div in:slideLeft out:slideRight>...</div>

// ----------------------------------------
// FADE - Desvanecer
// ----------------------------------------
export function fadeIn(node, { duration = 300, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `opacity: ${t}`
  };
}

export function fadeOut(node, { duration = 300, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `opacity: ${t}`
  };
}

// ----------------------------------------
// SLIDE - Deslizar horizontal
// ----------------------------------------
export function slideLeft(node, { duration = 300, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: translateX(${(1 - t) * 100}%);
      opacity: ${t}
    `
  };
}

export function slideRight(node, { duration = 300, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: translateX(${(1 - t) * -100}%);
      opacity: ${t}
    `
  };
}

export function slideUp(node, { duration = 300, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: translateY(${(1 - t) * 100}%);
      opacity: ${t}
    `
  };
}

export function slideDown(node, { duration = 300, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: translateY(${(1 - t) * -100}%);
      opacity: ${t}
    `
  };
}

// ----------------------------------------
// SCALE - Escalar
// ----------------------------------------
export function scaleIn(node, { duration = 300, delay = 0, start = 0.8 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: scale(${start + (1 - start) * t});
      opacity: ${t}
    `
  };
}

export function scaleOut(node, { duration = 300, delay = 0, end = 0.8 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: scale(${end + (1 - end) * t});
      opacity: ${t}
    `
  };
}

// ----------------------------------------
// ZOOM - Zoom (más dramático que scale)
// ----------------------------------------
export function zoomIn(node, { duration = 300, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: scale(${t * 1});
      opacity: ${t}
    `
  };
}

export function zoomOut(node, { duration = 300, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: scale(${1 + (1 - t) * 0.5});
      opacity: ${t}
    `
  };
}

// ----------------------------------------
// FLIP - Voltear
// ----------------------------------------
export function flipX(node, { duration = 400, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: perspective(400px) rotateX(${(1 - t) * 90}deg);
      opacity: ${t}
    `
  };
}

export function flipY(node, { duration = 400, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: perspective(400px) rotateY(${(1 - t) * 90}deg);
      opacity: ${t}
    `
  };
}

// ----------------------------------------
// ROTATE - Rotar
// ----------------------------------------
export function rotateIn(node, { duration = 300, delay = 0, degrees = 180 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: rotate(${(1 - t) * degrees}deg);
      opacity: ${t}
    `
  };
}

export function rotateOut(node, { duration = 300, delay = 0, degrees = 180 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      transform: rotate(${(1 - t) * -degrees}deg);
      opacity: ${t}
    `
  };
}

// ----------------------------------------
// BOUNCE - Rebote
// ----------------------------------------
export function bounceIn(node, { duration = 500, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => {
      const bounce = Math.sin(t * Math.PI * 2) * (1 - t) * 0.3;
      return `
        transform: scale(${t + bounce});
        opacity: ${Math.min(t * 2, 1)}
      `;
    }
  };
}

// ----------------------------------------
// PRESET COMBINATIONS - Combinaciones útiles
// ----------------------------------------

// Navegación hacia adelante (como push en Flutter)
export function pushLeft(node, params = {}) {
  return slideLeft(node, { duration: 250, ...params });
}

// Navegación hacia atrás (como pop en Flutter)
export function popRight(node, params = {}) {
  return slideRight(node, { duration: 250, ...params });
}

// ----------------------------------------
// DEFAULT PUSH - Transición por defecto entre pantallas
// Estilo Flutter: rápido al inicio, lento al final (ease-out)
// Uso: in:pushIn out:pushOut
// ----------------------------------------

// Curva ease-out cubic (como Flutter Curves.easeOutCubic)
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

// Curva ease-in cubic
function easeInCubic(t) {
  return t * t * t;
}

export function pushIn(node, { duration = 350, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => {
      const eased = easeOutCubic(t);
      return `
        transform: translateX(${(1 - eased) * 100}%);
        opacity: 1
      `;
    }
  };
}

export function pushOut(node, { duration = 350, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => {
      const eased = easeOutCubic(t);
      return `
        transform: translateX(${(1 - eased) * -30}%);
        opacity: ${0.5 + eased * 0.5}
      `;
    }
  };
}

// ----------------------------------------
// POP - Transición para goBack (espejo exacto de push)
// Uso: in:popIn out:popOut
// ----------------------------------------
export function popIn(node, { duration = 350, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => {
      const eased = easeOutCubic(t);
      // Espejo de pushOut: entra desde la izquierda
      return `
        transform: translateX(${(1 - eased) * -100}%);
        opacity: 1
      `;
    }
  };
}

export function popOut(node, { duration = 350, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => {
      const eased = easeOutCubic(t);
      // Espejo de pushIn: sale hacia la derecha
      return `
        transform: translateX(${(1 - eased) * 30}%);
        opacity: ${0.5 + eased * 0.5}
      `;
    }
  };
}

// ----------------------------------------
// DEFAULT FADE - Transición suave entre pantallas
// Uso: in:fadePageIn out:fadePageOut
// ----------------------------------------
export function fadePageIn(node, { duration = 300, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      opacity: ${t};
      transform: scale(${0.98 + t * 0.02})
    `
  };
}

export function fadePageOut(node, { duration = 200, delay = 0 } = {}) {
  return {
    duration,
    delay,
    css: (t) => `
      opacity: ${t}
    `
  };
}

// Modal que aparece
export function modalIn(node, params = {}) {
  return scaleIn(node, { duration: 200, start: 0.9, ...params });
}

// Modal que desaparece
export function modalOut(node, params = {}) {
  return fadeOut(node, { duration: 150, ...params });
}

// Página que aparece suavemente
export function pageIn(node, params = {}) {
  return fadeIn(node, { duration: 300, ...params });
}

// Página que desaparece suavemente
export function pageOut(node, params = {}) {
  return fadeOut(node, { duration: 200, ...params });
}
