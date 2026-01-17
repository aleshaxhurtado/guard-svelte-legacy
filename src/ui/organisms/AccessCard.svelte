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
</script>

{#if item}
  <button class="access-card" on:click={() => onClick(item)}>
    <div class="card-content">
      <div class="unit-badge">{item.destination.unit}</div>
      <p class="visitor-name">{item.visitor.name}</p>
      <p class="resident-info">{getActionText(item.type)} {item.destination.residentName}</p>
    </div>
    <div class="status-badge {getStatusClass(item.status)}">
      {getStatusText(item.status)}
    </div>
  </button>
{/if}

<style>
  .access-card {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px;
    background-color: #1e2126;
    border: 1px solid #252930;
    border-radius: 16px;
    width: 100%;
    text-align: left;
    transition: background-color 0.2s ease;
  }

  .access-card:active {
    background-color: #252930;
  }

  .card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .unit-badge {
    display: inline-flex;
    align-items: center;
    padding: 4px 8px;
    background-color: #282d35;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    color: var(--color-neutral-100);
    width: fit-content;
  }

  .visitor-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--color-neutral-100);
    margin: 0;
  }

  .resident-info {
    font-size: 13px;
    font-weight: 400;
    color: #515762;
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
