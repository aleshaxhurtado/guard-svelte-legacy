<script>
  // GestureDetector - Detectar gestos/toques
  // Similar al GestureDetector de Flutter
  
  export let onTap = null;
  export let onLongPress = null;
  export let onDoubleTap = null;
  export let className = '';
  
  let lastTap = 0;
  let longPressTimer = null;
  
  function handleClick(event) {
    if (onDoubleTap) {
      const now = Date.now();
      if (now - lastTap < 300) {
        onDoubleTap(event);
        lastTap = 0;
        return;
      }
      lastTap = now;
    }
    
    if (onTap) {
      onTap(event);
    }
  }
  
  function handleTouchStart(event) {
    if (onLongPress) {
      longPressTimer = setTimeout(() => {
        onLongPress(event);
      }, 500);
    }
  }
  
  function handleTouchEnd() {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  }
  
  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick(event);
    }
  }
</script>

<div 
  class="gesture-detector {className}"
  on:click={handleClick}
  on:keydown={handleKeyDown}
  on:touchstart={handleTouchStart}
  on:touchend={handleTouchEnd}
  on:touchcancel={handleTouchEnd}
  role="button"
  tabindex="0"
>
  <slot />
</div>

<style>
  .gesture-detector {
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
</style>
