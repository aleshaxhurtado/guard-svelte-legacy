<script>
  export let gap = '0';
  export let justify = 'flex-start';
  export let align = 'stretch';
  export let wrap = 'nowrap';
  export let className = '';
</script>

<div class="row {className}" style="gap: {gap}; justify-content: {justify}; align-items: {align}; flex-wrap: {wrap};">
  <slot />
</div>

<style>
  .row {
    display: flex;
    flex-direction: row;
  }
</style>
