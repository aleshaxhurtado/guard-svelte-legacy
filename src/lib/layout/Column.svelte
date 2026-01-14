<script>
  export let gap = '0';
  export let justify = 'flex-start';
  export let align = 'stretch';
  export let wrap = 'nowrap';
  export let padding = '0';
  export let className = '';
</script>

<div class="column {className}" style="gap: {gap}; justify-content: {justify}; align-items: {align}; flex-wrap: {wrap}; padding: {padding};">
  <slot />
</div>

<style>
  .column {
    display: flex;
    flex-direction: column;
  }
</style>
