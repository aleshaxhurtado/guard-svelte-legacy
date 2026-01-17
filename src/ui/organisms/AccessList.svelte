<script>
  // Components
  import AccessCard from './AccessCard.svelte';

  // Props
  export let items = [];
  export let title = '';
  export let onCardClick = () => {};
</script>

{#if items.length > 0}
  <div class="section">
    <h3 class="section-title">{title}</h3>
    <div class="cards-list">
      {#each items as item (item.id)}
        <AccessCard {item} onClick={onCardClick} />
      {/each}
    </div>
  </div>
{/if}

<style>
  .section {
    margin-bottom: 16px;
  }

  .section-title {
    font-size: 15px;
    font-weight: 500;
    color: var(--color-neutral-100);
    margin-bottom: 12px;
  }

  .cards-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
</style>
