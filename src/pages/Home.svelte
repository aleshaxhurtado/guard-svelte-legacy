<script>
  // Layouts
  import { Scaffold, Column, Row, Scrollable, SizedBox } from '@layouts';
  
  // Atoms
  import { Text, Button } from '@atoms';
  
  // Services
  import { goto } from '@lib/router.js';
  import { 
    logout, 
    getPerson, 
    getAssignments, 
    getCurrentAssignment,
    setCurrentAssignment 
  } from '@services';

  // Obtener datos de sesión
  let person = getPerson();
  let assignments = getAssignments();
  let currentAssignment = getCurrentAssignment();

  // Traducción de roles
  const roleLabels = {
    'guardia': 'Guardia',
    'portero': 'Portero',
    'supervisor': 'Supervisor',
    'jefe_seguridad': 'Jefe de Seguridad'
  };

  // Traducción de turnos
  const shiftLabels = {
    'diurno': 'Turno Diurno',
    'nocturno': 'Turno Nocturno',
    'mixto': 'Turno Mixto'
  };

  // Cambiar condominio activo
  function handleChangeCondo(assignmentId) {
    setCurrentAssignment(assignmentId);
    currentAssignment = getCurrentAssignment();
  }

  // Cerrar sesión
  async function handleLogout() {
    const result = await logout();
    if (result.success) {
      goto('/onboarding');
    }
  }

  // Ir al seeder (dev)
  function handleDevSeeder() {
    goto('/dev/seeder');
  }
</script>

<Scaffold>
  <Scrollable>
    <Column gap="16px" padding="24px">
      
      <!-- Header con saludo -->
      <Row justify="space-between" align="center">
        <Column gap="4px">
          <Text size="14px" color="var(--color-neutral-400)">Bienvenido</Text>
          <Text size="24px" weight="700" color="var(--color-neutral-100)">
            {person?.name || 'Guardia'}
          </Text>
        </Column>
        <div class="avatar">
          {#if person?.name}
            {person.name.charAt(0).toUpperCase()}
          {:else}
            G
          {/if}
        </div>
      </Row>

      <SizedBox height="8px" />

      <!-- Condominio actual -->
      {#if currentAssignment}
        <div class="current-condo-card">
          <Text size="11px" weight="600" color="var(--color-neutral-400)">
            UBICACIÓN ACTUAL
          </Text>
          <SizedBox height="8px" />
          <Text size="20px" weight="600" color="var(--color-neutral-100)">
            {currentAssignment.condo?.name || 'Sin asignar'}
          </Text>
          <SizedBox height="4px" />
          <Text size="13px" color="var(--color-neutral-400)">
            {currentAssignment.condo?.address || ''}
          </Text>
          <SizedBox height="12px" />
          <Row gap="8px">
            <div class="badge role">
              {roleLabels[currentAssignment.role] || currentAssignment.role}
            </div>
            <div class="badge shift">
              {shiftLabels[currentAssignment.shift] || currentAssignment.shift}
            </div>
            {#if currentAssignment.company}
              <div class="badge company">
                {currentAssignment.company}
              </div>
            {/if}
          </Row>
        </div>
      {:else}
        <div class="current-condo-card empty">
          <Text size="16px" color="var(--color-neutral-400)">
            No tienes asignaciones activas
          </Text>
        </div>
      {/if}

      <!-- Selector de condominios (si tiene más de uno) -->
      {#if assignments.length > 1}
        <div class="section">
          <Text size="12px" weight="600" color="var(--color-neutral-400)">
            TUS UBICACIONES ({assignments.length})
          </Text>
          <SizedBox height="12px" />
          <Column gap="8px">
            {#each assignments as assignment}
              <button 
                class="condo-item {assignment.id === currentAssignment?.id ? 'active' : ''}"
                on:click={() => handleChangeCondo(assignment.id)}
              >
                <Column gap="4px" align="flex-start">
                  <Text size="15px" weight="500" color="var(--color-neutral-100)">
                    {assignment.condo?.name || 'Condominio'}
                  </Text>
                  <Text size="12px" color="var(--color-neutral-400)">
                    {roleLabels[assignment.role] || assignment.role} · {shiftLabels[assignment.shift] || assignment.shift}
                  </Text>
                </Column>
                {#if assignment.id === currentAssignment?.id}
                  <div class="check-icon">✓</div>
                {/if}
              </button>
            {/each}
          </Column>
        </div>
      {/if}

      <SizedBox height="16px" />

      <!-- Acciones -->
      <Column gap="12px">
        <Button variant="secondary" size="medium" fullWidth={true} onClick={handleLogout}>
          Cerrar sesión
        </Button>
        
        <!-- Dev tools -->
        <Button variant="ghost" size="small" fullWidth={true} onClick={handleDevSeeder}>
          Dev Seeder
        </Button>
      </Column>

      <SizedBox height="24px" />
    </Column>
  </Scrollable>
</Scaffold>

<style>
  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: var(--color-primary-500);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 600;
    color: white;
  }

  .current-condo-card {
    background: linear-gradient(135deg, var(--color-primary-600) 0%, var(--color-primary-700) 100%);
    border-radius: 16px;
    padding: 20px;
  }

  .current-condo-card.empty {
    background: var(--color-neutral-800);
    text-align: center;
    padding: 32px 20px;
  }

  .badge {
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 500;
  }

  .badge.role {
    background: rgba(255, 255, 255, 0.2);
    color: white;
  }

  .badge.shift {
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.8);
  }

  .badge.company {
    background: var(--color-warning-500);
    color: var(--color-neutral-900);
  }

  .section {
    background: var(--color-neutral-900);
    border: 1px solid var(--color-neutral-800);
    border-radius: 12px;
    padding: 16px;
  }

  .condo-item {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
    border-radius: 10px;
    padding: 12px 16px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .condo-item:hover {
    background: var(--color-neutral-700);
  }

  .condo-item.active {
    border-color: var(--color-primary-500);
    background: rgba(var(--color-primary-500-rgb), 0.1);
  }

  .check-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--color-primary-500);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 14px;
  }
</style>
