<script>
  // Props
  export let item = null;
  export let onClick = () => {};

  // Obtener clase de estado para badge
  function getStatusClass(status) {
    if (status === 'approved') return 'badge-approved';
    if (status === 'waiting') return 'badge-waiting';
    if (status === 'rejected') return 'badge-rejected';
    if (status === 'inside') return 'badge-inside';
    return '';
  }

  // Obtener texto de estado
  function getStatusText(status) {
    if (status === 'approved') return 'Aprobado';
    if (status === 'waiting') return 'Esperando';
    if (status === 'rejected') return 'Rechazado';
    if (status === 'inside') return 'Adentro';
    return '';
  }

  // Texto según tipo
  function getActionText(type) {
    return type === 'delivery' ? 'Entrega a' : 'Visita a';
  }

  // Obtener clase de estado para la barra lateral
  function getStatusBarClass(status) {
    if (status === 'approved') return 'bar-approved';
    if (status === 'waiting') return 'bar-waiting';
    if (status === 'rejected') return 'bar-rejected';
    if (status === 'inside') return 'bar-inside';
    return '';
  }
</script>

{#if item}
  <button class="access-card" on:click={() => onClick(item)}>
    <div class="status-bar {getStatusBarClass(item.status)}"></div>
    <div class="card-content">
      <p class="visitor-name">{item.visitor.name}</p>
      <p class="resident-info">{getActionText(item.type)} {item.destination.residentName}</p>
      <div class="unit-badge">
        {#if item.destination.unitType}
          {item.destination.unitType} {item.destination.unit}
        {:else}
          {item.destination.unit}
        {/if}
      </div>
    </div>
    <div class="status-badge {getStatusClass(item.status)}">
      {getStatusText(item.status)}
    </div>
  </button>
{/if}

<style>
  .access-card {
    display: flex;
    align-items: stretch;
    gap: 10px;
    padding: 12px;
    background-color: #1e2126;
    border: 1px solid #252930;
    border-radius: 16px;
    width: 100%;
    text-align: left;
    transition: background-color 0.2s ease;
    overflow: hidden;
  }

  /* Barra de estado lateral */
  .status-bar {
    width: 2.5px;
    flex-shrink: 0;
    border-radius: 16px;
  }

  .status-bar.bar-approved {
    background: var(--color-semantic-success);
  }

  .status-bar.bar-waiting {
    background: var(--color-semantic-warning);
  }

  .status-bar.bar-rejected {
    background: var(--color-semantic-error);
  }

  .status-bar.bar-inside {
    background: var(--color-semantic-info);
  }

  .access-card:active {
    background-color: #252930;
  }

  .card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }

  .unit-badge {
    display: inline-flex;
    align-items: center;
    background-color: #282d35;
    padding: 4px 6px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 600;
    color: #949FB2;
    width: fit-content;
  }

  .visitor-name {
    font-size: 15px;
    font-weight: 550;
    color: var(--color-neutral-100);
    margin: 0;
  }

  .resident-info {
    font-size: 14px;
    font-weight: 400;
    color: #868E9A;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Status Badges */
  .status-badge {
    padding: 4px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 450;
    flex-shrink: 0;
    align-self: center;
  }

  .status-badge.badge-approved {
    background: rgba(0, 175, 144, 0.2);
    color: #34a853;
  }

  .status-badge.badge-waiting {
    background: #2d241d;
    color: #b26f34;
  }

  .status-badge.badge-rejected {
    background: #2d1d1d;
    color: #b93a3a;
  }

  .status-badge.badge-inside {
    background: rgba(75, 150, 215, 0.2);
    color: #4b96d7;
  }
</style>
