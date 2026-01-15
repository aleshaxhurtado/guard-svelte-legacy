<script>
    // aquí luego puedes recibir props reales
    let paso = "6/6";
  </script>
  
  <svelte:head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Confirmación de Ingreso</title>
  
    <link
      href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <link
      href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
      rel="stylesheet"
    />
  </svelte:head>
  
  <div class="app dark">
    <!-- HEADER -->
    <header class="header">
      <div class="header-top">
        <button class="icon-btn" aria-label="Volver">
          <span class="material-symbols-outlined">arrow_back</span>
        </button>
  
        <h1>Confirmación</h1>
  
        <div class="step">{paso}</div>
      </div>
  
      <div class="progress">
        <span class="active"></span>
        <span class="active"></span>
        <span class="active"></span>
        <span class="active"></span>
        <span class="active"></span>
        <span class="pending"></span>
      </div>
    </header>
  
    <!-- MAIN -->
    <main>
      <!-- DESTINO -->
      <section class="card destination">
        <span class="label">Destino</span>
  
        <div class="destino-num">
          <span class="material-symbols-outlined">apartment</span>
          <h2>402</h2>
        </div>
  
        <p>Torre A</p>
      </section>
  
      <!-- GRID -->
      <div class="grid">
        <div class="row-2">
          <article class="card">
            <div class="card-head">
              <span class="material-symbols-outlined">person</span>
              <span>Tipo</span>
            </div>
            <strong>Visitante</strong>
          </article>
  
          <article class="card">
            <div class="card-head">
              <span class="material-symbols-outlined">group</span>
              <span>Personas</span>
            </div>
            <strong>2</strong>
          </article>
        </div>
  
        <article class="card vehicle">
          <div>
            <div class="card-head">
              <span class="material-symbols-outlined">directions_car</span>
              <span>Vehículo</span>
            </div>
            <span class="muted">Toyota Corolla • Gris</span>
          </div>
  
          <div class="plate">ABC-123</div>
        </article>
  
        <article class="note">
          <span class="material-symbols-outlined">info</span>
          <div>
            <span class="note-title">Nota</span>
            <p>Autorizado por Sr. Martínez vía Intercomunicador.</p>
          </div>
        </article>
      </div>
    </main>
  
    <!-- FOOTER -->
    <footer>
      <button class="btn primary">
        <span class="material-symbols-outlined">check_circle</span>
        Confirmar Ingreso
      </button>
  
      <button class="btn secondary">
        <span class="material-symbols-outlined">edit</span>
        Corregir / Editar
      </button>
    </footer>
  </div>
  
  <style>
    :global(body) {
      margin: 0;
      font-family: "Lexend", sans-serif;
    }
  
    .app {
      min-height: 100dvh;
      background: #f2f2f2;
      color: #0f172a;
      display: flex;
      flex-direction: column;
    }
  
    .app.dark {
      background: #101818;
      color: #ffffff;
    }
  
    /* HEADER */
    .header {
      padding: 1rem;
      position: sticky;
      top: 0;
      background: inherit;
      z-index: 10;
    }
  
    .header-top {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
  
    h1 {
      flex: 1;
      text-align: center;
      text-transform: uppercase;
      font-weight: 800;
      font-size: 1.25rem;
      margin: 0;
    }
  
    .icon-btn {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      border: none;
      background: transparent;
      cursor: pointer;
    }
  
    .icon-btn span {
      font-size: 32px;
    }
  
    .step {
      width: 48px;
      text-align: center;
      font-weight: 700;
      color: #009485;
    }
  
    .progress {
      display: flex;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }
  
    .progress span {
      flex: 1;
      height: 8px;
      border-radius: 999px;
    }
  
    .active {
      background: #009485;
    }
  
    .pending {
      border: 2px solid #009485;
      background: #ffffff;
    }
  
    /* MAIN */
    main {
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      flex: 1;
    }
  
    .card {
      background: #ffffff;
      border-radius: 12px;
      border: 1px solid #e5e7eb;
      padding: 1rem;
    }
  
    .dark .card {
      background: #1f2929;
      border-color: #395653;
    }
  
    .destination {
      text-align: center;
      border-width: 2px;
    }
  
    .label {
      font-size: 0.75rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      opacity: 0.7;
    }
  
    .destino-num {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
    }
  
    .destino-num span {
      font-size: 40px;
      color: #009485;
    }
  
    h2 {
      font-size: 42px;
      margin: 0;
    }
  
    .grid {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
  
    .row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
    }
  
    .card-head {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.75rem;
      text-transform: uppercase;
      opacity: 0.7;
    }
  
    .card strong {
      font-size: 1.25rem;
    }
  
    .vehicle {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  
    .plate {
      padding: 0.5rem 0.75rem;
      border: 2px solid #cbd5f5;
      border-radius: 8px;
      font-family: monospace;
      font-size: 1.5rem;
      font-weight: 700;
    }
  
    .note {
      display: flex;
      gap: 0.75rem;
      background: #fff7ed;
      border: 1px solid #fde68a;
      border-radius: 12px;
      padding: 1rem;
    }
  
    .dark .note {
      background: #2c261a;
      border-color: #78350f;
    }
  
    .note-title {
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
    }
  
    /* FOOTER */
    footer {
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      border-top: 1px solid #e5e7eb;
    }
  
    .btn {
      height: 56px;
      border-radius: 12px;
      font-weight: 800;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      border: none;
      cursor: pointer;
    }
  
    .primary {
      background: #4caf50;
      color: white;
      height: 64px;
    }
  
    .secondary {
      background: transparent;
      border: 2px solid #cbd5e1;
    }
  </style>
  