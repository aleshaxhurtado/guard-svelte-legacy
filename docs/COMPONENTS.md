# Componentes Disponibles

Este proyecto incluye componentes estilo Flutter para construir UIs de forma simple y predecible.

## Layout Components (`@layout`)

### Scaffold
Layout principal de la app. Maneja safe areas automáticamente.

```svelte
<Scaffold useSafeArea={true} backgroundColor="var(--color-bg)">
  <!-- contenido -->
</Scaffold>
```

### Column
Contenedor vertical (flex-direction: column).

```svelte
<Column gap="16px" justify="center" align="center">
  <div>Item 1</div>
  <div>Item 2</div>
</Column>
```

### Row
Contenedor horizontal (flex-direction: row).

```svelte
<Row gap="8px" justify="space-between" align="center">
  <div>Left</div>
  <div>Right</div>
</Row>
```

### Center
Centra su contenido vertical y horizontalmente.

```svelte
<Center>
  <div>Contenido centrado</div>
</Center>
```

### Container
Contenedor con propiedades de estilo (como Flutter Container).

```svelte
<Container 
  width="200px" 
  height="100px" 
  padding="16px"
  color="var(--color-surface-1)"
  borderRadius="8px"
>
  <!-- contenido -->
</Container>
```

### Padding
Agrega padding a su contenido.

```svelte
<Padding all="16px">...</Padding>
<Padding horizontal="24px" vertical="16px">...</Padding>
<Padding top="8px" bottom="8px">...</Padding>
```

### SizedBox
Caja con tamaño fijo. Útil como espaciador.

```svelte
<SizedBox height="16px" />
<SizedBox width="8px" />
```

### Expanded
Expande para llenar espacio disponible en un Row/Column.

```svelte
<Row>
  <div>Fixed</div>
  <Expanded>
    <div>Takes remaining space</div>
  </Expanded>
</Row>
```

### Stack
Contenedor para posicionamiento absoluto.

```svelte
<Stack width="100%" height="200px">
  <Positioned top="0px" left="0px">
    <div>Top Left</div>
  </Positioned>
  <Positioned bottom="0px" right="0px">
    <div>Bottom Right</div>
  </Positioned>
</Stack>
```

### Positioned
Hijo posicionado dentro de un Stack.

```svelte
<Positioned top="10px" left="10px" width="100px">
  <div>Positioned element</div>
</Positioned>
```

### SafeArea
Aplica safe area insets selectivamente.

```svelte
<SafeArea top={true} bottom={true} left={false} right={false}>
  <!-- contenido -->
</SafeArea>
```

### Scrollable
Contenedor con scroll.

```svelte
<Scrollable direction="vertical">
  <!-- contenido largo -->
</Scrollable>
```

### GestureDetector
Detecta toques y gestos.

```svelte
<GestureDetector 
  onTap={() => console.log('tap')}
  onLongPress={() => console.log('long press')}
  onDoubleTap={() => console.log('double tap')}
>
  <div>Tócame</div>
</GestureDetector>
```

---

## Atoms (`@atoms`)

### Text
Texto con estilos.

```svelte
<Text size="16px" weight="600" color="var(--color-neutral-100)">
  Hola mundo
</Text>
```

### Button
Botón con variantes.

```svelte
<Button variant="primary" size="medium" onClick={handleClick}>
  Click me
</Button>

<!-- Variantes: primary, secondary, outline, ghost -->
<!-- Tamaños: small, medium, large -->
```

### Icon
Icono SVG.

```svelte
<Icon name="arrow-left" size="24px" color="var(--color-neutral-100)" />

<!-- Iconos disponibles: arrow-left, arrow-right, close, menu, check, 
     plus, minus, search, user, settings, home -->
```

### Divider
Línea separadora.

```svelte
<Divider />
<Divider indent="16px" />
<Divider vertical={true} />
```

### Spacer
Espacio flexible.

```svelte
<Row>
  <div>Left</div>
  <Spacer />
  <div>Right</div>
</Row>
```

---

## Molecules (`@molecules`)

### AppBar
Barra superior de la app.

```svelte
<AppBar title="Mi App" elevation={true} centerTitle={false}>
  <div slot="leading">
    <Icon name="menu" />
  </div>
  <div slot="actions">
    <Icon name="settings" />
  </div>
</AppBar>
```

### BottomNavBar
Barra de navegación inferior.

```svelte
<script>
  let activeTab = 'home';
  const items = [
    { id: 'home', label: 'Inicio', icon: '🏠' },
    { id: 'search', label: 'Buscar', icon: '🔍' },
  ];
</script>

<BottomNavBar 
  items={items}
  activeId={activeTab}
  onSelect={(item) => activeTab = item.id}
/>
```

### Card
Tarjeta con elevación.

```svelte
<Card elevation={2} padding="16px" borderRadius="12px">
  <!-- contenido -->
</Card>
```

### ListTile
Elemento de lista.

```svelte
<ListTile 
  title="Título" 
  subtitle="Descripción"
  onTap={() => console.log('tapped')}
>
  <div slot="leading">
    <Icon name="user" />
  </div>
  <div slot="trailing">
    <Icon name="arrow-right" />
  </div>
</ListTile>
```

---

## Capacitor Helpers (`@lib/capacitor.js`)

```javascript
import { 
  isNative, 
  isAndroid, 
  isIOS, 
  isWeb,
  initApp,
  setupStatusBar,
  setStatusBarColor,
  hideStatusBar,
  showStatusBar
} from '@lib/capacitor.js';

// Verificar plataforma
if (isNative()) {
  console.log('Running on mobile');
}

// Cambiar status bar
await setStatusBarColor('#FF0000', 'LIGHT');
```

---

## CSS Variables

### Colores
```css
--color-neutral-900 a --color-neutral-100
--color-brand-primary
--color-brand-secondary
--color-semantic-success
--color-semantic-warning
--color-semantic-error
--color-semantic-info
--color-bg
--color-surface-1, --color-surface-2, --color-surface-3
```

### Safe Areas
```css
--safe-area-top
--safe-area-bottom
--safe-area-left
--safe-area-right
--status-bar-height
--nav-bar-height
--keyboard-height
```
