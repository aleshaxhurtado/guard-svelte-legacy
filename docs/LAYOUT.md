# Layout Components — Chuleta

Componentes de layout inspirados en Flutter. Todos usan **flexbox** exclusivamente.

---

## 📦 Importar

```javascript
import Scaffold from '@layout/Scaffold.svelte';
import Column from '@layout/Column.svelte';
import Row from '@layout/Row.svelte';
import Center from '@layout/Center.svelte';
import Expanded from '@layout/Expanded.svelte';
import Stack from '@layout/Stack.svelte';
import Positioned from '@layout/Positioned.svelte';
import Container from '@layout/Container.svelte';
import Padding from '@layout/Padding.svelte';
import SizedBox from '@layout/SizedBox.svelte';
import Scrollable from '@layout/Scrollable.svelte';
import SafeArea from '@layout/SafeArea.svelte';
import GestureDetector from '@layout/GestureDetector.svelte';
```

---

## 🏗️ Scaffold

Contenedor principal de página. Maneja safe areas automáticamente.

```svelte
<Scaffold>
  <!-- contenido -->
</Scaffold>

<Scaffold useSafeArea={false} backgroundColor="var(--color-surface)">
  <!-- sin safe area -->
</Scaffold>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `useSafeArea` | boolean | `true` | Aplica padding de safe areas |
| `backgroundColor` | string | `var(--color-bg)` | Color de fondo |
| `className` | string | `''` | Clases CSS adicionales |

---

## 📐 Column

Layout vertical (flex-direction: column).

```svelte
<Column>
  <Text>Item 1</Text>
  <Text>Item 2</Text>
</Column>

<Column gap="16px" align="center" justify="space-between">
  <!-- con gap y alineación -->
</Column>

<Column paddingHorizontal="24px" paddingVertical="16px">
  <!-- con padding -->
</Column>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `gap` | string | `'0'` | Espacio entre items |
| `justify` | string | `'flex-start'` | justify-content |
| `align` | string | `'stretch'` | align-items |
| `wrap` | string | `'nowrap'` | flex-wrap |
| `padding` | string | `null` | Padding uniforme |
| `paddingHorizontal` | string | `null` | Padding izq/der |
| `paddingVertical` | string | `null` | Padding arriba/abajo |
| `paddingTop` | string | `null` | Padding superior |
| `paddingBottom` | string | `null` | Padding inferior |
| `paddingLeft` | string | `null` | Padding izquierdo |
| `paddingRight` | string | `null` | Padding derecho |
| `className` | string | `''` | Clases CSS adicionales |

**Prioridad padding:** `paddingTop` > `paddingVertical` > `padding`

---

## 📏 Row

Layout horizontal (flex-direction: row).

```svelte
<Row>
  <Text>Item 1</Text>
  <Text>Item 2</Text>
</Row>

<Row gap="8px" align="center" justify="space-between">
  <!-- con gap y alineación -->
</Row>

<Row paddingHorizontal="16px">
  <!-- con padding -->
</Row>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `gap` | string | `'0'` | Espacio entre items |
| `justify` | string | `'flex-start'` | justify-content |
| `align` | string | `'stretch'` | align-items |
| `wrap` | string | `'nowrap'` | flex-wrap |
| `padding` | string | `null` | Padding uniforme |
| `paddingHorizontal` | string | `null` | Padding izq/der |
| `paddingVertical` | string | `null` | Padding arriba/abajo |
| `paddingTop` | string | `null` | Padding superior |
| `paddingBottom` | string | `null` | Padding inferior |
| `paddingLeft` | string | `null` | Padding izquierdo |
| `paddingRight` | string | `null` | Padding derecho |
| `className` | string | `''` | Clases CSS adicionales |

---

## 🎯 Center

Centra contenido vertical y horizontalmente.

```svelte
<Center>
  <Text>Centrado</Text>
</Center>

<Center paddingHorizontal="24px">
  <!-- centrado con padding lateral -->
</Center>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `width` | string | `null` | Ancho del contenedor |
| `height` | string | `null` | Alto del contenedor |
| `padding` | string | `null` | Padding uniforme |
| `paddingHorizontal` | string | `null` | Padding izq/der |
| `paddingVertical` | string | `null` | Padding arriba/abajo |
| `paddingTop` | string | `null` | Padding superior |
| `paddingBottom` | string | `null` | Padding inferior |
| `paddingLeft` | string | `null` | Padding izquierdo |
| `paddingRight` | string | `null` | Padding derecho |
| `className` | string | `''` | Clases CSS adicionales |

---

## 📈 Expanded

Expande para llenar espacio disponible (flex: 1).

```svelte
<Column>
  <Text>Header</Text>
  <Expanded>
    <!-- ocupa todo el espacio restante -->
  </Expanded>
  <Text>Footer</Text>
</Column>

<Row>
  <Expanded flex={2}>
    <!-- 2/3 del espacio -->
  </Expanded>
  <Expanded flex={1}>
    <!-- 1/3 del espacio -->
  </Expanded>
</Row>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `flex` | number | `1` | Factor de crecimiento |
| `className` | string | `''` | Clases CSS adicionales |

---

## 📚 Stack

Contenedor para posicionamiento absoluto. Usar con `Positioned`.

```svelte
<Stack>
  <img src="background.jpg" />
  <Positioned bottom="16px" right="16px">
    <Button>Flotante</Button>
  </Positioned>
</Stack>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `width` | string | `'100%'` | Ancho del stack |
| `height` | string | `'100%'` | Alto del stack |
| `className` | string | `''` | Clases CSS adicionales |

---

## 📍 Positioned

Hijo posicionado dentro de un Stack.

```svelte
<Stack>
  <Positioned top="0" left="0" right="0">
    <!-- arriba, ancho completo -->
  </Positioned>
  
  <Positioned bottom="16px" right="16px">
    <!-- esquina inferior derecha -->
  </Positioned>
  
  <Positioned top="50%" left="50%" width="200px" height="200px">
    <!-- centrado con tamaño fijo -->
  </Positioned>
</Stack>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `top` | string | `null` | Distancia desde arriba |
| `bottom` | string | `null` | Distancia desde abajo |
| `left` | string | `null` | Distancia desde izquierda |
| `right` | string | `null` | Distancia desde derecha |
| `width` | string | `null` | Ancho fijo |
| `height` | string | `null` | Alto fijo |
| `className` | string | `''` | Clases CSS adicionales |

---

## 📦 Container

Contenedor con propiedades de estilo.

```svelte
<Container 
  width="300px" 
  height="200px"
  padding="16px"
  color="var(--color-surface)"
  borderRadius="12px"
>
  <!-- contenido -->
</Container>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `width` | string | `null` | Ancho |
| `height` | string | `null` | Alto |
| `padding` | string | `null` | Padding |
| `margin` | string | `null` | Margin |
| `color` | string | `null` | Background color |
| `borderRadius` | string | `null` | Border radius |
| `border` | string | `null` | Border |
| `className` | string | `''` | Clases CSS adicionales |

---

## 🔲 Padding

Wrapper que agrega padding. (Nota: Column, Row y Center ya tienen padding integrado)

```svelte
<Padding all="16px">
  <!-- padding uniforme -->
</Padding>

<Padding horizontal="24px" vertical="16px">
  <!-- padding por ejes -->
</Padding>

<Padding top="32px" bottom="16px" left="8px" right="8px">
  <!-- padding específico -->
</Padding>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `all` | string | `null` | Padding en todos los lados |
| `horizontal` | string | `null` | Padding izq/der |
| `vertical` | string | `null` | Padding arriba/abajo |
| `top` | string | `null` | Padding superior |
| `bottom` | string | `null` | Padding inferior |
| `left` | string | `null` | Padding izquierdo |
| `right` | string | `null` | Padding derecho |
| `className` | string | `''` | Clases CSS adicionales |

**Prioridad:** `top` > `vertical` > `all`

---

## 📏 SizedBox

Caja con tamaño fijo. Útil como espaciador.

```svelte
<!-- Espaciador vertical -->
<SizedBox height="16px" />

<!-- Espaciador horizontal (en Row) -->
<SizedBox width="8px" />

<!-- Caja con tamaño fijo -->
<SizedBox width="100px" height="100px">
  <img src="avatar.jpg" />
</SizedBox>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `width` | string | `null` | Ancho fijo |
| `height` | string | `null` | Alto fijo |

---

## 📜 Scrollable

Contenedor con scroll.

```svelte
<Scrollable>
  <!-- scroll vertical (default) -->
</Scrollable>

<Scrollable direction="horizontal">
  <!-- scroll horizontal -->
</Scrollable>

<Scrollable direction="both">
  <!-- scroll en ambas direcciones -->
</Scrollable>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `direction` | string | `'vertical'` | `'vertical'`, `'horizontal'`, `'both'` |
| `className` | string | `''` | Clases CSS adicionales |

---

## 🛡️ SafeArea

Aplica safe area insets (notch, home indicator, etc).

```svelte
<SafeArea>
  <!-- safe area en todos los lados -->
</SafeArea>

<SafeArea top={true} bottom={false}>
  <!-- solo safe area superior -->
</SafeArea>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `top` | boolean | `true` | Aplicar safe area superior |
| `bottom` | boolean | `true` | Aplicar safe area inferior |
| `left` | boolean | `true` | Aplicar safe area izquierda |
| `right` | boolean | `true` | Aplicar safe area derecha |
| `className` | string | `''` | Clases CSS adicionales |

---

## 👆 GestureDetector

Detecta gestos táctiles.

```svelte
<GestureDetector onTap={() => console.log('tap!')}>
  <Card>Tócame</Card>
</GestureDetector>

<GestureDetector 
  onTap={handleTap}
  onLongPress={handleLongPress}
  onDoubleTap={handleDoubleTap}
>
  <!-- múltiples gestos -->
</GestureDetector>
```

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `onTap` | function | `null` | Callback al tocar |
| `onLongPress` | function | `null` | Callback al mantener presionado (500ms) |
| `onDoubleTap` | function | `null` | Callback al doble tap |
| `className` | string | `''` | Clases CSS adicionales |

---

## 🎨 Patrones Comunes

### Página básica

```svelte
<Scaffold>
  <AppBar>
    <span slot="title">Mi Página</span>
  </AppBar>
  
  <Expanded>
    <Scrollable>
      <Column padding="16px" gap="16px">
        <!-- contenido -->
      </Column>
    </Scrollable>
  </Expanded>
</Scaffold>
```

### Centrar contenido

```svelte
<Scaffold>
  <Expanded>
    <Center paddingHorizontal="24px">
      <Card>Contenido centrado</Card>
    </Center>
  </Expanded>
</Scaffold>
```

### Header fijo + contenido scrolleable

```svelte
<Scaffold>
  <Row padding="16px">
    <Text>Header fijo</Text>
  </Row>
  
  <Expanded>
    <Scrollable>
      <!-- contenido largo -->
    </Scrollable>
  </Expanded>
</Scaffold>
```

### FAB (Floating Action Button)

```svelte
<Scaffold>
  <Stack>
    <Expanded>
      <!-- contenido principal -->
    </Expanded>
    
    <Positioned bottom="24px" right="24px">
      <Button variant="primary">+</Button>
    </Positioned>
  </Stack>
</Scaffold>
```

### Dos columnas proporcionales

```svelte
<Row gap="16px">
  <Expanded flex={2}>
    <!-- 66% del espacio -->
  </Expanded>
  <Expanded flex={1}>
    <!-- 33% del espacio -->
  </Expanded>
</Row>
```

---

## ⚠️ Reglas Importantes

1. **Solo flexbox** — No usar CSS Grid
2. **Solo px** — No usar rem, em, %, etc (excepto en flex)
3. **Scaffold siempre root** — Toda página inicia con Scaffold
4. **Expanded necesita padre flex** — Solo funciona dentro de Column/Row
5. **Positioned necesita Stack** — Solo funciona dentro de Stack
