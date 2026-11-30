<?php
require_once __DIR__ . '/src/AppController.php';
$app = new AppController();
?>
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vellora — Atelier Admin</title>
  <meta name="theme-color" content="#0C0C0D">
  <script src="js/theme.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/admin.css">
</head>
<body class="admin-body">

<div class="admin-shell">

  <!-- ══════════ SIDEBAR ══════════ -->
  <aside class="admin-side" id="adminSide">
    <a class="admin-brand" href="index.php">
      <span class="admin-brand__mark">V</span>
      <span>
        <span class="admin-brand__name">Vellora</span>
        <span class="admin-brand__sub">Atelier Admin</span>
      </span>
    </a>

    <nav class="admin-nav" aria-label="Admin sections">
      <p class="admin-nav__label">Overview</p>
      <button class="admin-nav__item is-active" type="button" data-view="dashboard">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>
        <span>Dashboard</span>
      </button>

      <p class="admin-nav__label">Catalogue</p>
      <button class="admin-nav__item" type="button" data-view="products">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0l-7.2-7.2A2 2 0 0 1 3 12V5a2 2 0 0 1 2-2h7a2 2 0 0 1 1.4.6l7.2 7.2a2 2 0 0 1 0 2.6z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>
        <span>Products</span>
        <em class="admin-nav__count" id="navProductCount">0</em>
      </button>
      <button class="admin-nav__item" type="button" data-view="categories">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>
        <span>Departments</span>
        <em class="admin-nav__count" id="navCatCount">0</em>
      </button>
      <button class="admin-nav__item" type="button" data-view="orders">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/></svg>
        <span>Orders</span>
        <em class="admin-nav__count admin-nav__count--hot" id="navOrderCount">0</em>
      </button>

      <p class="admin-nav__label">Storefront</p>
      <button class="admin-nav__item" type="button" data-view="appearance">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none" opacity=".55"/></svg>
        <span>Appearance</span>
      </button>
      <button class="admin-nav__item" type="button" data-view="settings">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>
        <span>Settings</span>
      </button>
    </nav>

    <div class="admin-side__foot">
      <a class="admin-side__store" href="index.php">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9 12 3l9 6v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-8h6v8"/></svg>
        View storefront
      </a>
      <p class="admin-side__note">Changes save to this browser.<br>Reset anytime in Settings.</p>
    </div>
  </aside>

  <!-- ══════════ MAIN ══════════ -->
  <div class="admin-main">

    <!-- topbar -->
    <header class="admin-top">
      <button class="admin-burger" type="button" id="adminBurger" aria-label="Menu" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
      <div class="admin-top__crumb">
        <span>Vellora</span><i>/</i><strong id="crumbNow">Dashboard</strong>
      </div>
      <div class="admin-top__tools">
        <button class="admin-search-open" type="button" id="searchOpen" aria-label="Search the admin panel">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <span>Search</span><kbd>/</kbd>
        </button>
        <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="Switch between night and day theme">
          <span class="theme-toggle__icon theme-toggle__icon--sun" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></span>
          <span class="theme-toggle__icon theme-toggle__icon--moon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></span>
          <span class="theme-toggle__label theme-toggle__label--day">Day</span><span class="theme-toggle__label theme-toggle__label--night">Night</span>
        </button>
        <div class="admin-user" title="Signed in as the atelier owner">
          <span class="admin-user__ava">AR</span>
          <span class="admin-user__txt"><strong>Atelier Owner</strong><em>Full access</em></span>
        </div>
      </div>
    </header>

    <div class="admin-content">

      <!-- ────────── DASHBOARD ────────── -->
      <section class="admin-view is-active" data-panel="dashboard">
        <div class="view-head">
          <div>
            <p class="view-head__kicker">Atelier overview</p>
            <h1 class="view-head__title">Good to see you.</h1>
            <p class="view-head__sub" id="dashGreeting">Here is how the house is performing today.</p>
          </div>
          <div class="view-head__actions">
            <a class="btn-v btn-v--line" href="index.php">Open storefront</a>
            <button class="btn-v btn-v--gold" type="button" data-goto="products" data-new-product>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
              New product
            </button>
          </div>
        </div>

        <div class="stat-grid" id="statGrid"></div>

        <div class="dash-grid">
          <article class="panel">
            <header class="panel__head">
              <div><h2 class="panel__title">Latest orders</h2><p class="panel__sub">The five most recent atelier requests</p></div>
              <button class="panel__link" type="button" data-goto="orders">All orders</button>
            </header>
            <div class="panel__body panel__body--flush" id="dashOrders"></div>
          </article>

          <div class="dash-col">
            <article class="panel">
              <header class="panel__head">
                <div><h2 class="panel__title">Catalogue</h2><p class="panel__sub">Spread across departments</p></div>
              </header>
              <div class="panel__body" id="dashCatChart"></div>
            </article>
            <article class="panel">
              <header class="panel__head">
                <div><h2 class="panel__title">House notes</h2><p class="panel__sub">Small things worth doing</p></div>
              </header>
              <div class="panel__body" id="dashNotes"></div>
            </article>
          </div>
        </div>
      </section>

      <!-- ────────── PRODUCTS ────────── -->
      <section class="admin-view" data-panel="products">
        <div class="view-head">
          <div>
            <p class="view-head__kicker">Catalogue</p>
            <h1 class="view-head__title">Products</h1>
            <p class="view-head__sub">Edit prices, names and copy — the storefront follows instantly.</p>
          </div>
          <div class="view-head__actions">
            <button class="btn-v btn-v--line" type="button" id="restoreCatalogue">Restore defaults</button>
            <button class="btn-v btn-v--gold" type="button" data-new-product>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
              New product
            </button>
          </div>
        </div>

        <div class="toolbar">
          <label class="toolbar__search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input type="search" id="prodSearch" placeholder="Search by name, department or tag…" aria-label="Search products">
          </label>
          <label class="toolbar__select">
            <span>Department</span>
            <select id="prodFilter"></select>
          </label>
          <label class="toolbar__select">
            <span>Sort</span>
            <select id="prodSort">
              <option value="new">Newest</option>
              <option value="price-desc">Price · high to low</option>
              <option value="price-asc">Price · low to high</option>
              <option value="name">Name A–Z</option>
            </select>
          </label>
        </div>

        <div class="panel">
          <div class="table-wrap">
            <table class="v-table" id="prodTable">
              <thead>
                <tr>
                  <th class="th-prod">Product</th>
                  <th>Department</th>
                  <th class="th-num">Price</th>
                  <th>Status</th>
                  <th class="th-actions">Actions</th>
                </tr>
              </thead>
              <tbody id="prodRows"></tbody>
            </table>
          </div>
          <p class="table-empty" id="prodEmpty" hidden>No products match that search.</p>
        </div>
      </section>

      <!-- ────────── DEPARTMENTS ────────── -->
      <section class="admin-view" data-panel="categories">
        <div class="view-head">
          <div>
            <p class="view-head__kicker">Catalogue</p>
            <h1 class="view-head__title">Departments</h1>
            <p class="view-head__sub">The eleven rooms of the house and what lives in each.</p>
          </div>
        </div>
        <div class="cat-admin-grid" id="catAdminGrid"></div>
      </section>

      <!-- ────────── ORDERS ────────── -->
      <section class="admin-view" data-panel="orders">
        <div class="view-head">
          <div>
            <p class="view-head__kicker">Fulfilment</p>
            <h1 class="view-head__title">Orders</h1>
            <p class="view-head__sub">Checkouts made in this browser. Demo data until a backend is connected.</p>
          </div>
          <div class="view-head__actions">
            <button class="btn-v btn-v--line" type="button" id="seedOrders">Load sample orders</button>
            <button class="btn-v btn-v--line" type="button" id="clearOrders">Clear all</button>
          </div>
        </div>
        <div class="order-admin-list" id="orderAdminList"></div>
      </section>

      <!-- ────────── APPEARANCE ────────── -->
      <section class="admin-view" data-panel="appearance">
        <div class="view-head">
          <div>
            <p class="view-head__kicker">Storefront</p>
            <h1 class="view-head__title">Appearance</h1>
            <p class="view-head__sub">The default theme visitors see on their first visit.</p>
          </div>
        </div>

        <div class="theme-pick">
          <button class="theme-card" type="button" data-default-theme="dark" aria-pressed="false">
            <span class="theme-card__preview theme-card__preview--dark">
              <i class="tcp-nav"></i><i class="tcp-hero"></i><i class="tcp-row"></i><i class="tcp-row tcp-row--short"></i><i class="tcp-foot"></i>
            </span>
            <span class="theme-card__meta">
              <strong>Night</strong>
              <em>Gilt-stamped black leather. The original house look.</em>
            </span>
            <span class="theme-card__check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12.5 4.5 4.5L19 7"/></svg>
            </span>
          </button>

          <button class="theme-card" type="button" data-default-theme="light" aria-pressed="false">
            <span class="theme-card__preview theme-card__preview--light">
              <i class="tcp-nav"></i><i class="tcp-hero"></i><i class="tcp-row"></i><i class="tcp-row tcp-row--short"></i><i class="tcp-foot"></i>
            </span>
            <span class="theme-card__meta">
              <strong>Day</strong>
              <em>Warm white paper, brass ink. Bright and quiet.</em>
            </span>
            <span class="theme-card__check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12.5 4.5 4.5L19 7"/></svg>
            </span>
          </button>
        </div>

        <article class="panel panel--note">
          <header class="panel__head"><div><h2 class="panel__title">How the theme works</h2></div></header>
          <div class="panel__body">
            <p class="prose">Every page of the storefront and this panel share one theme engine. You choose the <strong>default</strong> here — it applies to visitors who have never picked a theme for themselves. Once someone uses the Day/Night button in the navbar, their own choice wins and is remembered on their device.</p>
            <div class="theme-now">
              <span>Your current view</span>
              <strong id="themeNow">Night</strong>
              <button class="btn-v btn-v--line btn-v--sm" type="button" data-theme-toggle>Flip it</button>
            </div>
          </div>
        </article>
      </section>

      <!-- ────────── SETTINGS ────────── -->
      <section class="admin-view" data-panel="settings">
        <div class="view-head">
          <div>
            <p class="view-head__kicker">Housekeeping</p>
            <h1 class="view-head__title">Settings</h1>
            <p class="view-head__sub">Data for this admin panel lives in this browser only.</p>
          </div>
        </div>

        <div class="settings-grid">
          <article class="panel">
            <header class="panel__head"><div><h2 class="panel__title">Storage</h2><p class="panel__sub">What the panel remembers</p></div></header>
            <div class="panel__body">
              <ul class="storage-list" id="storageList"></ul>
              <div class="settings-actions">
                <button class="btn-v btn-v--line" type="button" id="exportData">Export JSON</button>
                <label class="btn-v btn-v--line btn-v--file">Import JSON<input type="file" id="importData" accept="application/json" hidden></label>
                <button class="btn-v btn-v--danger" type="button" id="resetAll">Reset everything</button>
              </div>
            </div>
          </article>

          <article class="panel">
            <header class="panel__head"><div><h2 class="panel__title">Safety net</h2><p class="panel__sub">Demo safeguards</p></div></header>
            <div class="panel__body">
              <p class="prose">This is a front-end demo: there is no server, so edits live in <code>localStorage</code>. Use <em>Export</em> before clearing browser data, and <em>Import</em> to restore the catalogue on another device. Deleting a seed product hides it rather than destroying it in code, and <em>Restore defaults</em> brings everything back.</p>
            </div>
          </article>
        </div>
      </section>

    </div>
  </div>
</div>

<!-- ══════════ PRODUCT DRAWER ══════════ -->
<div class="drawer" id="pdDrawer" aria-hidden="true">
  <div class="drawer__scrim" data-drawer-close></div>
  <aside class="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="pdTitle">
    <header class="drawer__head">
      <div>
        <p class="drawer__kicker" id="pdKicker">Edit product</p>
        <h2 class="drawer__title" id="pdTitle">Product</h2>
      </div>
      <button class="drawer__x" type="button" data-drawer-close aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
    </header>

    <form class="drawer__body" id="pdForm" novalidate>
      <input type="hidden" id="pdId">
      <div class="pd-preview" id="pdPreview"></div>

      <label class="fld"><span>Name</span><input type="text" id="pdName" required maxlength="80"></label>

      <div class="fld-row">
        <label class="fld"><span>Price (৳)</span><input type="number" id="pdPrice" min="0" step="1" required></label>
        <label class="fld"><span>Department</span><select id="pdCat"></select></label>
      </div>

      <label class="fld"><span>Short tag <em>optional</em></span><input type="text" id="pdTag" maxlength="28" placeholder="e.g. New arrival"></label>

      <label class="fld"><span>Description</span><textarea id="pdDesc" rows="4" maxlength="400"></textarea></label>

      <label class="fld-check">
        <input type="checkbox" id="pdFeatured">
        <span><strong>Feature on the homepage</strong><em>Appears in “The collection edit”.</em></span>
      </label>

      <p class="fld-error" id="pdError" hidden></p>

      <footer class="drawer__foot">
        <button class="btn-v btn-v--danger btn-v--sm" type="button" id="pdDelete">Delete</button>
        <span class="drawer__spacer"></span>
        <button class="btn-v btn-v--line btn-v--sm" type="button" data-drawer-close>Cancel</button>
        <button class="btn-v btn-v--gold btn-v--sm" type="submit">Save product</button>
      </footer>
    </form>
  </aside>
</div>

<!-- ══════════ COMMAND PALETTE ══════════ -->
<div class="palette" id="palette" aria-hidden="true">
  <div class="palette__scrim" data-palette-close></div>
  <div class="palette__box" role="dialog" aria-modal="true" aria-label="Jump to">
    <div class="palette__input">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input type="text" id="paletteInput" placeholder="Jump to a section or product…" autocomplete="off">
      <kbd>esc</kbd>
    </div>
    <ul class="palette__list" id="paletteList"></ul>
  </div>
</div>

<div class="toast-v" id="toast" role="status" aria-live="polite"></div>

<script src="js/products.js"></script>
<script src="js/admin.js"></script>
</body>
</html>
