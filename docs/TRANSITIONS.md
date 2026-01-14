# Transiciones de Pantalla

Sistema de transiciones para animaciones entre pantallas, similar a Flutter.

## Importar

```javascript
import { fadeIn, slideLeft, scaleIn, ... } from '@transitions';
```

## Uso Básico

```svelte
<!-- Transición de entrada y salida (misma animación) -->
<div transition:fadeIn>
  Contenido
</div>

<!-- Transiciones diferentes para entrada y salida -->
<div in:slideLeft out:slideRight>
  Contenido
</div>

<!-- Con parámetros -->
<div in:fadeIn={{ duration: 500, delay: 100 }}>
  Contenido
</div>
```

## Transiciones Disponibles

### Fade - Desvanecer

| Función | Descripción |
|---------|-------------|
| `fadeIn` | Aparece desvaneciendo |
| `fadeOut` | Desaparece desvaneciendo |

```svelte
<div in:fadeIn={{ duration: 300 }}>...</div>
```

### Slide - Deslizar

| Función | Descripción |
|---------|-------------|
| `slideLeft` | Entra desde la derecha |
| `slideRight` | Entra desde la izquierda |
| `slideUp` | Entra desde abajo |
| `slideDown` | Entra desde arriba |

```svelte
<!-- Navegación típica: entra desde derecha, sale hacia izquierda -->
<div in:slideLeft out:slideRight>...</div>
```

### Scale - Escalar

| Función | Descripción |
|---------|-------------|
| `scaleIn` | Aparece escalando desde pequeño |
| `scaleOut` | Desaparece escalando hacia pequeño |

```svelte
<div in:scaleIn={{ start: 0.8 }}>...</div>
```

**Parámetros adicionales:**
- `start`: Escala inicial (default: 0.8)
- `end`: Escala final para scaleOut (default: 0.8)

### Zoom - Zoom dramático

| Función | Descripción |
|---------|-------------|
| `zoomIn` | Aparece desde escala 0 |
| `zoomOut` | Desaparece creciendo |

```svelte
<div in:zoomIn={{ duration: 400 }}>...</div>
```

### Flip - Voltear

| Función | Descripción |
|---------|-------------|
| `flipX` | Voltea en eje X (vertical) |
| `flipY` | Voltea en eje Y (horizontal) |

```svelte
<div in:flipY={{ duration: 400 }}>...</div>
```

### Rotate - Rotar

| Función | Descripción |
|---------|-------------|
| `rotateIn` | Aparece rotando |
| `rotateOut` | Desaparece rotando |

```svelte
<div in:rotateIn={{ degrees: 90 }}>...</div>
```

**Parámetros adicionales:**
- `degrees`: Grados de rotación (default: 180)

### Bounce - Rebote

| Función | Descripción |
|---------|-------------|
| `bounceIn` | Aparece con efecto rebote |

```svelte
<div in:bounceIn={{ duration: 500 }}>...</div>
```

## Presets - Combinaciones Útiles

Transiciones preconfiguradas para casos comunes:

| Función | Descripción | Uso típico |
|---------|-------------|------------|
| `pushLeft` | Slide rápido desde derecha | Navegar hacia adelante |
| `popRight` | Slide rápido desde izquierda | Navegar hacia atrás |
| `modalIn` | Scale suave | Abrir modal |
| `modalOut` | Fade rápido | Cerrar modal |
| `pageIn` | Fade entrada | Cambio de página |
| `pageOut` | Fade salida | Cambio de página |

```svelte
<!-- Navegación estilo app -->
<div in:pushLeft out:popRight>
  <Page />
</div>

<!-- Modal -->
<div in:modalIn out:modalOut>
  <Modal />
</div>
```

## Parámetros Comunes

Todas las transiciones aceptan estos parámetros:

| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `duration` | number | 300 | Duración en milisegundos |
| `delay` | number | 0 | Retraso antes de iniciar |

```svelte
<div in:fadeIn={{ duration: 500, delay: 200 }}>
  Aparece después de 200ms, dura 500ms
</div>
```

## Ejemplos Completos

### Splash Screen con animación

```svelte
<script>
  import { fadeIn, scaleIn } from '@transitions';
</script>

<div class="splash" in:fadeIn={{ duration: 500 }}>
  <img in:scaleIn={{ duration: 600, delay: 200, start: 0.7 }} />
</div>
```

### Navegación entre páginas

```svelte
<script>
  import { pushLeft, popRight } from '@transitions';
  let showPage = true;
</script>

{#if showPage}
  <div in:pushLeft out:popRight>
    <PageContent />
  </div>
{/if}
```

### Modal animado

```svelte
<script>
  import { modalIn, modalOut, fadeIn, fadeOut } from '@transitions';
  let showModal = false;
</script>

{#if showModal}
  <!-- Backdrop -->
  <div class="backdrop" in:fadeIn out:fadeOut on:click={() => showModal = false} />
  
  <!-- Modal -->
  <div class="modal" in:modalIn out:modalOut>
    <h2>Título</h2>
    <p>Contenido del modal</p>
  </div>
{/if}
```

### Botón con efecto

```svelte
<script>
  import { bounceIn } from '@transitions';
  let showButton = true;
</script>

{#if showButton}
  <button in:bounceIn={{ duration: 500 }}>
    ¡Click me!
  </button>
{/if}
```

## Notas

- Las transiciones usan CSS transforms para mejor rendimiento
- Todas incluyen `opacity` para transiciones suaves
- Puedes combinar `in:` y `out:` con diferentes transiciones
- Para transiciones iguales de entrada/salida, usa `transition:`
