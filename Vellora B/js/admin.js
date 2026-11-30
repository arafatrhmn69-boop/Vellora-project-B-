/* =========================================================================
   VELLORA — ATELIER ADMIN
   Front-end console. All edits persist to localStorage under
   "vellora_admin_data" and are merged into the catalogue by products.js,
   so the storefront reflects them on its next load.
   ========================================================================= */
(function () {
  'use strict';

  /* ---------- storage ---------------------------------------------------- */
  const KEY = 'vellora_admin_data';
  const ORD_KEY = 'vellora_orders';

  const blank = () => ({ overrides: {}, custom: [], deleted: [] });

  const Store = {
    read() {
      try {
        const d = JSON.parse(localStorage.getItem(KEY));
        return Object.assign(blank(), d || {});
      } catch (e) { return blank(); }
    },
    write(data) {
      try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    },
    reset() { localStorage.removeItem(KEY); }
  };

  let data = Store.read();

  const money = p => '৳' + Number(p || 0).toLocaleString('en-US');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const catOf = id => (typeof findCategory === 'function' ? findCategory(id) : null);
  /* seed ids are the ones products.js generated from SEEDS (e.g. "belts-01");
     anything else was created in this admin panel */
  const isSeedId = id => /^[a-z]+-\d{2}$/.test(String(id || ''));
  const catName = id => (catOf(id) || {}).name || (id || '—');

  /* ---------- toast ------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }

  /* ---------- navigation ------------------------------------------------- */
  const NAV_LABEL = {
    dashboard: 'Dashboard', products: 'Products', categories: 'Departments',
    orders: 'Orders', appearance: 'Appearance', settings: 'Settings'
  };

  const views = Array.from(document.querySelectorAll('[data-panel]'));
  const navItems = Array.from(document.querySelectorAll('.admin-nav__item'));
  const crumbNow = document.getElementById('crumbNow');
  const side = document.getElementById('adminSide');
  const burger = document.getElementById('adminBurger');

  function go(view) {
    if (!NAV_LABEL[view]) view = 'dashboard';
    views.forEach(v => v.classList.toggle('is-active', v.dataset.panel === view));
    navItems.forEach(b => {
      const on = b.dataset.view === view;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-current', on ? 'page' : 'false');
    });
    if (crumbNow) crumbNow.textContent = NAV_LABEL[view];
    if (side) side.classList.remove('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    if (location.hash !== '#' + view) {
      history.replaceState(null, '', '#' + view);
    }
    /* scroll the content pane back to the top without relying on window.scrollTo */
    try { document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch (e) {}
    if (view === 'dashboard') renderDashboard();
    if (view === 'products') renderProducts();
    if (view === 'categories') renderCategories();
    if (view === 'orders') renderOrders();
    if (view === 'appearance') renderAppearance();
    if (view === 'settings') renderSettings();
  }

  navItems.forEach(b => b.addEventListener('click', () => go(b.dataset.view)));
  document.querySelectorAll('[data-goto]').forEach(b =>
    b.addEventListener('click', () => go(b.dataset.goto)));
  if (burger) burger.addEventListener('click', () => {
    const open = side.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });

  /* ---------- catalogue view model --------------------------------------- */
  /* products[] is the seed catalogue with admin overrides already merged by
     products.js. For editing we work against fresh seed values so a reset is
     always possible. */
  function catalogue() {
    return (typeof products !== 'undefined' ? products : []).slice();
  }

  /* ---------- dashboard -------------------------------------------------- */
  function renderDashboard() {
    const list = catalogue();
    const cats = (typeof CATEGORIES !== 'undefined') ? CATEGORIES : [];
    const orders = readOrders();

    const revenue = orders.reduce((s, o) => s + (o.total || 0), 0);
    const units = orders.reduce((s, o) => s + (o.items || []).reduce((a, i) => a + (i.qty || 0), 0), 0);
    const avg = orders.length ? revenue / orders.length : 0;

    const stats = [
      { label: 'Revenue', value: money(revenue), foot: orders.length + ' order' + (orders.length === 1 ? '' : 's') + ' in this browser', icon: '<path d="M12 2v20M17 6.5C17 4.6 14.8 3.5 12 3.5S7 4.6 7 6.5s2.2 2.8 5 3.4 5 1.6 5 3.6-2.2 3-5 3-5-1.1-5-3"/>' },
      { label: 'Units sold', value: units, foot: 'across all departments', icon: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>' },
      { label: 'Average order', value: money(Math.round(avg)), foot: 'per completed checkout', icon: '<path d="M4 19V5m0 14h16M8 15V9m4 6V6m4 9v-3"/>' },
      { label: 'Catalogue', value: list.length, unit: 'pieces', foot: cats.length + ' departments', icon: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0l-7.2-7.2A2 2 0 0 1 3 12V5a2 2 0 0 1 2-2h7a2 2 0 0 1 1.4.6l7.2 7.2a2 2 0 0 1 0 2.6z"/><circle cx="7.5" cy="7.5" r="1.5"/>' }
    ];

    const grid = document.getElementById('statGrid');
    if (grid) {
      grid.innerHTML = stats.map(s => `
        <article class="stat">
          <div class="stat__top">
            <p class="stat__label">${esc(s.label)}</p>
            <span class="stat__ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${s.icon}</svg></span>
          </div>
          <p class="stat__value">${esc(String(s.value))}${s.unit ? `<small>${esc(s.unit)}</small>` : ''}</p>
          <p class="stat__foot"><span class="stat__dot"></span>${esc(s.foot)}</p>
        </article>`).join('');
    }

    // latest orders
    const dOrders = document.getElementById('dashOrders');
    if (dOrders) {
      const latest = orders.slice(0, 5);
      dOrders.innerHTML = latest.length ? latest.map(o => `
        <div class="mini-row">
          <span class="mini-row__id">#${esc(o.id)}</span>
          <span class="mini-row__who">
            <strong>${esc(o.customer || 'Guest')}</strong>
            <em>${esc(o.date || '')} · ${(o.items || []).length} item${(o.items || []).length === 1 ? '' : 's'}</em>
          </span>
          <span class="pill pill--${o.status || 'new'}">${esc(o.status || 'new')}</span>
          <span class="mini-row__amt">${money(o.total)}</span>
        </div>`).join('')
        : `<div class="mini-row"><span class="mini-row__who"><em>No orders yet — use “Load sample orders” in Orders to see the panel in action.</em></span></div>`;
    }

    // category spread
    const chart = document.getElementById('dashCatChart');
    if (chart) {
      const counts = {};
      list.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
      const rows = (typeof CATEGORIES !== 'undefined' ? CATEGORIES : [])
        .map(c => ({ name: c.name, n: counts[c.id] || 0 }))
        .sort((a, b) => b.n - a.n)
        .slice(0, 6);
      const max = Math.max(1, ...rows.map(r => r.n));
      chart.innerHTML = rows.map(r => `
        <div class="bar-row">
          <div class="bar-row__top">
            <span class="bar-row__name">${esc(r.name)}</span>
            <span class="bar-row__val">${r.n}</span>
          </div>
          <div class="bar-row__track"><div class="bar-row__fill" data-w="${Math.round((r.n / max) * 100)}"></div></div>
        </div>`).join('');
      requestAnimationFrame(() => {
        chart.querySelectorAll('.bar-row__fill').forEach(f => { f.style.width = f.dataset.w + '%'; });
      });
    }

    // house notes
    const notes = document.getElementById('dashNotes');
    if (notes) {
      const noTag = list.filter(p => !p.tag).length;
      const pricey = list.filter(p => p.price >= 15000).length;
      const items = [
        { t: `<strong>${noTag}</strong> piece${noTag === 1 ? '' : 's'} without a short tag — tags add urgency on cards.` },
        { t: `<strong>${pricey}</strong> piece${pricey === 1 ? '' : 's'} above ৳15,000 carry the atelier’s top price band.` },
        { t: `Theme default is <strong>${esc((VelloraTheme && VelloraTheme.defaultOf()) || 'night')}</strong> for new visitors.` }
      ];
      notes.innerHTML = items.map(n => `
        <div class="note-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 8v5m0 3.5v.01"/><circle cx="12" cy="12" r="9"/></svg>
          <span>${n.t}</span>
        </div>`).join('');
    }

    const greet = document.getElementById('dashGreeting');
    if (greet) {
      const h = new Date().getHours();
      const part = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
      greet.textContent = `Good ${part}. ${list.length} pieces across ${cats.length} departments, ${orders.length} order${orders.length === 1 ? '' : 's'} recorded.`;
    }
  }

  /* ---------- products --------------------------------------------------- */
  const prodRows = document.getElementById('prodRows');
  const prodEmpty = document.getElementById('prodEmpty');
  const prodSearch = document.getElementById('prodSearch');
  const prodFilter = document.getElementById('prodFilter');
  const prodSort = document.getElementById('prodSort');

  function fillCatSelect(sel, withAll) {
    if (!sel) return;
    const cats = (typeof CATEGORIES !== 'undefined') ? CATEGORIES : [];
    sel.innerHTML = (withAll ? `<option value="">All departments</option>` : '') +
      cats.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
  }

  function renderProducts() {
    if (!prodRows) return;
    const q = (prodSearch.value || '').trim().toLowerCase();
    const cat = prodFilter.value;
    const sort = prodSort.value;

    let list = catalogue();
    if (q) list = list.filter(p =>
      (p.name || '').toLowerCase().includes(q) ||
      (p.tag || '').toLowerCase().includes(q) ||
      catName(p.category).toLowerCase().includes(q));
    if (cat) list = list.filter(p => p.category === cat);

    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'name') list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    else list.reverse();

    prodRows.innerHTML = list.map(p => {
      const isCustom = (data.custom || []).some(c => c.id === p.id);
      const edited = !isCustom && data.overrides[p.id];
      return `
      <tr data-id="${esc(p.id)}">
        <td>
          <div class="cell-prod">
            <span class="cell-prod__img">${p.images && p.images[0] ? `<img src="${esc(p.images[0])}" alt="" loading="lazy">` : ''}</span>
            <span class="cell-prod__txt">
              <span class="cell-prod__name">${esc(p.name)}</span>
              <span class="cell-prod__meta">${esc(p.id)}${edited ? ' · edited' : ''}${isCustom ? ' · added' : ''}</span>
              ${p.tag ? `<span class="tag-chip">${esc(p.tag)}</span>` : ''}
            </span>
          </div>
        </td>
        <td>${esc(catName(p.category))}</td>
        <td class="cell-num">${money(p.price)}</td>
        <td>${p.featured
            ? '<span class="pill pill--new">Featured</span>'
            : '<span class="pill">Catalogue</span>'}</td>
        <td>
          <div class="row-actions">
            <button class="icon-btn" type="button" data-edit="${esc(p.id)}" title="Edit" aria-label="Edit ${esc(p.name)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>
            </button>
            <button class="icon-btn icon-btn--del" type="button" data-del="${esc(p.id)}" title="Delete" aria-label="Delete ${esc(p.name)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
            </button>
          </div>
        </td>
      </tr>`;
    }).join('');

    if (prodEmpty) prodEmpty.hidden = list.length > 0;

    const count = document.getElementById('navProductCount');
    if (count) count.textContent = String(catalogue().length);
  }

  if (prodSearch) prodSearch.addEventListener('input', renderProducts);
  if (prodFilter) prodFilter.addEventListener('change', renderProducts);
  if (prodSort) prodSort.addEventListener('change', renderProducts);

  if (prodRows) prodRows.addEventListener('click', e => {
    const edit = e.target.closest('[data-edit]');
    const del = e.target.closest('[data-del]');
    if (edit) openDrawer(edit.dataset.edit);
    if (del) deleteProduct(del.dataset.del);
  });

  /* ---------- drawer (add / edit) ---------------------------------------- */
  const drawer = document.getElementById('pdDrawer');
  const form = document.getElementById('pdForm');
  const els = {
    id: document.getElementById('pdId'),
    name: document.getElementById('pdName'),
    price: document.getElementById('pdPrice'),
    cat: document.getElementById('pdCat'),
    tag: document.getElementById('pdTag'),
    desc: document.getElementById('pdDesc'),
    featured: document.getElementById('pdFeatured'),
    title: document.getElementById('pdTitle'),
    kicker: document.getElementById('pdKicker'),
    preview: document.getElementById('pdPreview'),
    error: document.getElementById('pdError'),
    del: document.getElementById('pdDelete')
  };
  let editingId = null;

  function openDrawer(id) {
    fillCatSelect(els.cat, false);
    const p = id ? (typeof findProduct === 'function' ? findProduct(id) : null) : null;
    editingId = p ? p.id : null;

    els.title.textContent = p ? p.name : 'New product';
    els.kicker.textContent = p ? 'Edit product' : 'Add to catalogue';
    els.id.value = p ? p.id : '';
    els.name.value = p ? p.name : '';
    els.price.value = p ? p.price : '';
    els.tag.value = p ? (p.tag || '') : 'New arrival';
    els.desc.value = p ? (p.description || '') : '';
    els.featured.checked = p ? !!p.featured : false;
    els.cat.value = p ? p.category : ((typeof CATEGORIES !== 'undefined' && CATEGORIES[0]) ? CATEGORIES[0].id : '');
    els.error.hidden = true;
    els.del.style.visibility = p ? 'visible' : 'hidden';

    els.preview.innerHTML = p && p.images && p.images[0]
      ? `<img src="${esc(p.images[0])}" alt="">`
      : `<span class="pd-preview__none">No photograph yet</span>`;

    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => els.name.focus(), 120);
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-drawer-close]').forEach(b => b.addEventListener('click', closeDrawer));
  document.querySelectorAll('[data-new-product]').forEach(b => b.addEventListener('click', () => openDrawer(null)));

  function slug(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  }

  function saveProduct(e) {
    if (e) e.preventDefault();
    const name = els.name.value.trim();
    const price = Number(els.price.value);
    const cat = els.cat.value;

    if (name.length < 2) return showErr('Give the piece a name of at least two characters.');
    if (!Number.isFinite(price) || price < 0) return showErr('Enter a valid price.');
    if (!cat) return showErr('Choose a department.');

    const payload = {
      name, price: Math.round(price), category: cat,
      tag: els.tag.value.trim(),
      description: els.desc.value.trim(),
      featured: els.featured.checked
    };

    if (editingId) {
      const p = findProduct(editingId);
      const isCustom = (data.custom || []).some(c => c.id === editingId);
      if (isCustom) {
        const idx = data.custom.findIndex(c => c.id === editingId);
        data.custom[idx] = Object.assign({}, data.custom[idx], payload);
      } else {
        data.overrides[editingId] = Object.assign({}, data.overrides[editingId], payload);
      }
      Store.write(data);
      if (p) Object.assign(p, payload); // live update without reload
      toast('Saved · ' + name);
    } else {
      const cat2 = catOf(cat);
      const id = 'admin-' + slug(name || 'piece') + '-' + Date.now().toString(36);
      const pool = (typeof IMAGE_POOL !== 'undefined' && IMAGE_POOL[cat]) || [];
      const cover = pool[0] || '';
      const p = Object.assign({
        id,
        categoryName: cat2 ? cat2.name : '',
        sub: '',
        images: [cover, cover, cover, cover, cover, cover],
        specs: buildSpecs(cat, (data.custom || []).length, name),
        rating: 4.8, reviews: 0
      }, payload);
      data.custom.push(p);
      Store.write(data);
      if (typeof products !== 'undefined') products.push(p);
      toast('Added · ' + name);
    }

    fetch('api.php?action=products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingId ? Object.assign({ id: editingId }, payload) : payload)
    }).catch(() => {});

    renderProducts();
    renderDashboard();
    closeDrawer();
  }

  function showErr(msg) {
    els.error.textContent = msg;
    els.error.hidden = false;
  }

  if (form) form.addEventListener('submit', saveProduct);

  function deleteProduct(id) {
    const p = findProduct(id);
    if (!p) return;
    if (!confirm('Remove “' + p.name + '” from the catalogue?\n\nThe storefront will stop showing it. Restore defaults brings seed products back.')) return;
    data.custom = (data.custom || []).filter(c => c.id !== id);
    delete data.overrides[id];
    if (isSeedId(id) && !(data.deleted || []).includes(id)) {
      data.deleted = (data.deleted || []).concat(id);
    }
    Store.write(data);
    // reflect immediately in the in-memory catalogue
    if (typeof products !== 'undefined') {
      const i = products.findIndex(x => x.id === id);
      if (i > -1) products.splice(i, 1);
    }
    fetch('api.php?action=products&id=' + encodeURIComponent(id), {
      method: 'DELETE'
    }).catch(() => {});
    renderProducts();
    renderDashboard();
    toast('Removed · ' + p.name);
  }

  const pdDelete = document.getElementById('pdDelete');
  if (pdDelete) pdDelete.addEventListener('click', () => {
    if (!editingId) return;
    const id = editingId;
    closeDrawer();
    deleteProduct(id);
  });

  /* ---------- categories -------------------------------------------------- */
  function renderCategories() {
    const grid = document.getElementById('catAdminGrid');
    if (!grid) return;
    const cats = (typeof CATEGORIES !== 'undefined') ? CATEGORIES : [];
    const list = catalogue();
    grid.innerHTML = cats.map(c => {
      const mine = list.filter(p => p.category === c.id);
      const avg = mine.length ? Math.round(mine.reduce((s, p) => s + p.price, 0) / mine.length) : 0;
      return `
      <article class="cat-admin">
        <div class="cat-admin__head">
          <span class="cat-admin__img">${(typeof IMAGE_POOL !== 'undefined' && IMAGE_POOL[c.id] && IMAGE_POOL[c.id][0]) ? `<img src="${esc(IMAGE_POOL[c.id][0])}" alt="" loading="lazy">` : ''}</span>
          <div>
            <h3 class="cat-admin__name">${esc(c.name)}</h3>
            <p class="cat-admin__tag">${esc(c.blurb || '')}</p>
          </div>
        </div>
        <div class="cat-admin__foot">
          <span>${mine.length} piece${mine.length === 1 ? '' : 's'}${avg ? ' · avg ' + money(avg) : ''}</span>
          <button type="button" data-view-cat="${esc(c.id)}">View in shop →</button>
        </div>
      </article>`;
    }).join('');

    grid.querySelectorAll('[data-view-cat]').forEach(b =>
      b.addEventListener('click', () => {
        window.open('products.php?cat=' + encodeURIComponent(b.dataset.viewCat), '_blank');
      }));

    const count = document.getElementById('navCatCount');
    if (count) count.textContent = String(cats.length);
  }

  /* ---------- orders ------------------------------------------------------ */
  let serverOrdersLoaded = false;
  function syncOrdersFromApi() {
    fetch('api.php?action=orders')
      .then(r => r.json())
      .then(d => {
        if (d.ok && Array.isArray(d.orders)) {
          const apiOrders = d.orders.map(o => ({
            id: o.id,
            customer: o.customer_name,
            date: o.created_at ? o.created_at.slice(0, 16) : '',
            total: Number(o.total || 0),
            status: o.status || 'new',
            items: (o.items || []).map(i => ({
              name: i.product_name,
              qty: Number(i.qty || 1),
              price: Number(i.price || 0)
            }))
          }));
          localStorage.setItem(ORD_KEY, JSON.stringify(apiOrders));
          renderOrders();
          renderDashboard();
        }
      })
      .catch(() => {});
  }

  function readOrders() {
    if (!serverOrdersLoaded) {
      serverOrdersLoaded = true;
      syncOrdersFromApi();
    }
    try {
      const raw = JSON.parse(localStorage.getItem(ORD_KEY));
      if (Array.isArray(raw) && raw.length) return raw;
    } catch (e) {}
    return demoOrders();
  }

  const demoOrders = () => ([
    { id: 'VLR-1042', customer: 'Nusrat Jahan', date: 'Today, 11:24', total: 28400, status: 'new', items: [{ name: 'Hand-finished calfskin tote', qty: 1, price: 18900 }, { name: 'Brass belt buckle', qty: 1, price: 9500 }] },
    { id: 'VLR-1041', customer: 'Arif Hossain', date: 'Today, 09:02', total: 12600, status: 'paid', items: [{ name: 'Suede driving loafer', qty: 1, price: 12600 }] },
    { id: 'VLR-1040', customer: 'Farhana Rahman', date: 'Yesterday, 18:47', total: 41500, status: 'shipped', items: [{ name: 'Weekender in vegetable-tanned hide', qty: 1, price: 32000 }, { name: 'Silk pocket square', qty: 1, price: 9500 }] },
    { id: 'VLR-1039', customer: 'Tanvir Ahmed', date: 'Yesterday, 14:10', total: 8900, status: 'done', items: [{ name: 'Leather card holder', qty: 1, price: 8900 }] },
    { id: 'VLR-1038', customer: 'Meher Chowdhury', date: '26 Nov, 20:35', total: 21300, status: 'done', items: [{ name: 'Half-brogue oxford', qty: 1, price: 16800 }, { name: 'Shoe cream kit', qty: 1, price: 4500 }] }
  ]);

  function renderOrders() {
    const wrap = document.getElementById('orderAdminList');
    if (!wrap) return;
    const orders = readOrders();
    if (!orders.length) {
      wrap.innerHTML = `<article class="panel"><p class="table-empty">No orders yet. Load sample orders to preview the fulfilment view.</p></article>`;
      return;
    }
    wrap.innerHTML = orders.map(o => `
      <article class="order-card">
        <div class="order-card__top">
          <span class="order-card__id">#${esc(o.id)}</span>
          <span class="order-card__when">${esc(o.date || '')}</span>
          <span class="pill pill--${esc(o.status || 'new')}">${esc(o.status || 'new')}</span>
          <span class="order-card__total">${money(o.total)}</span>
        </div>
        <div class="order-card__items">
          ${(o.items || []).map(i => `
            <div class="order-item">
              <span class="order-item__img"></span>
              <span>${esc(i.name)}</span>
              <span class="order-item__qty">× ${i.qty || 1}</span>
              <span class="order-item__price">${money(i.price)}</span>
            </div>`).join('')}
        </div>
        <div class="order-card__foot">
          <span class="order-card__cust">Requested by <strong>${esc(o.customer || 'Guest')}</strong></span>
          <button class="btn-v btn-v--line btn-v--sm" type="button" data-ostatus="${esc(o.id)}">Advance status</button>
        </div>
      </article>`).join('');

    wrap.querySelectorAll('[data-ostatus]').forEach(b =>
      b.addEventListener('click', () => advanceOrder(b.dataset.ostatus)));

    const count = document.getElementById('navOrderCount');
    if (count) count.textContent = String(orders.length);
  }

  const STATUS_FLOW = ['new', 'paid', 'shipped', 'done'];
  function advanceOrder(id) {
    const orders = readOrders();
    const o = orders.find(x => x.id === id);
    if (!o) return;
    const i = STATUS_FLOW.indexOf(o.status || 'new');
    o.status = STATUS_FLOW[(i + 1) % STATUS_FLOW.length];
    try { localStorage.setItem(ORD_KEY, JSON.stringify(orders)); } catch (e) {}
    fetch('api.php?action=orders/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: id, status: o.status })
    }).catch(() => {});
    renderOrders();
    renderDashboard();
    toast('#' + id + ' · ' + o.status);
  }

  const seedBtn = document.getElementById('seedOrders');
  if (seedBtn) seedBtn.addEventListener('click', () => {
    try { localStorage.setItem(ORD_KEY, JSON.stringify(demoOrders())); } catch (e) {}
    fetch('api.php?action=orders/seed', { method: 'POST' }).catch(() => {});
    renderOrders(); renderDashboard();
    toast('Sample orders loaded');
  });

  const clearOrdersBtn = document.getElementById('clearOrders');
  if (clearOrdersBtn) clearOrdersBtn.addEventListener('click', () => {
    if (!confirm('Clear all orders from this browser?')) return;
    try { localStorage.setItem(ORD_KEY, '[]'); } catch (e) {}
    fetch('api.php?action=orders', { method: 'DELETE' }).catch(() => {});
    renderOrders(); renderDashboard();
    toast('Orders cleared');
  });

  /* ---------- appearance -------------------------------------------------- */
  function renderAppearance() {
    const def = (window.VelloraTheme && VelloraTheme.defaultOf()) || 'dark';
    document.querySelectorAll('[data-default-theme]').forEach(card => {
      card.setAttribute('aria-pressed', String(card.dataset.defaultTheme === def));
    });
    const now = document.getElementById('themeNow');
    if (now) {
      const cur = (window.VelloraTheme && VelloraTheme.get()) || 'dark';
      now.textContent = cur === 'light' ? 'Day' : 'Night';
    }
  }

  document.querySelectorAll('[data-default-theme]').forEach(card =>
    card.addEventListener('click', () => {
      const val = card.dataset.defaultTheme;
      if (window.VelloraTheme) VelloraTheme.setDefault(val);
      // preview the default immediately for this admin
      if (window.VelloraTheme) VelloraTheme.set(val);
      renderAppearance();
      toast('Default theme · ' + (val === 'light' ? 'Day' : 'Night'));
    }));

  document.addEventListener('vellora:theme', () => {
    const now = document.getElementById('themeNow');
    if (now) {
      const cur = (window.VelloraTheme && VelloraTheme.get()) || 'dark';
      now.textContent = cur === 'light' ? 'Day' : 'Night';
    }
  });

  /* ---------- settings ---------------------------------------------------- */
  function humanBytes(n) {
    if (!n) return '0 B';
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1024 / 1024).toFixed(1) + ' MB';
  }

  function renderSettings() {
    const list = document.getElementById('storageList');
    if (!list) return;
    const rows = [
      ['Admin data', KEY],
      ['Orders', ORD_KEY],
      ['Cart', 'vellora_cart'],
      ["Visitor's theme", 'vellora_theme'],
      ['Default theme', 'vellora_default_theme']
    ].map(([label, key]) => {
      const v = localStorage.getItem(key);
      const size = v ? new Blob([v]).size : 0;
      return `<li><span>${esc(label)}</span><span>${v ? humanBytes(size) : 'empty'}</span></li>`;
    });
    list.innerHTML = rows.join('');
  }

  const exportBtn = document.getElementById('exportData');
  if (exportBtn) exportBtn.addEventListener('click', () => {
    const payload = {
      admin: Store.read(),
      orders: localStorage.getItem(ORD_KEY),
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'vellora-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Backup downloaded');
  });

  const importInput = document.getElementById('importData');
  if (importInput) importInput.addEventListener('change', () => {
    const file = importInput.files && importInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const d = JSON.parse(String(reader.result));
        if (d.admin) { localStorage.setItem(KEY, JSON.stringify(d.admin)); }
        if (typeof d.orders === 'string') { localStorage.setItem(ORD_KEY, d.orders); }
        toast('Backup imported — reloading');
        setTimeout(() => location.reload(), 700);
      } catch (e) { toast('That file could not be read'); }
    };
    reader.readAsText(file);
    importInput.value = '';
  });

  const resetAll = document.getElementById('resetAll');
  if (resetAll) resetAll.addEventListener('click', () => {
    if (!confirm('Reset everything?\n\nCatalogue edits, custom products and orders will be cleared. The default theme returns to Night. Cart and visitor theme are untouched.')) return;
    Store.reset();
    localStorage.removeItem(ORD_KEY);
    localStorage.removeItem('vellora_default_theme');
    fetch('api.php?action=reset', { method: 'POST' }).finally(() => {
      toast('Reset — reloading');
      setTimeout(() => location.reload(), 700);
    });
  });

  const restoreBtn = document.getElementById('restoreCatalogue');
  if (restoreBtn) restoreBtn.addEventListener('click', () => {
    if (!confirm('Restore the original catalogue?\n\nAll price/name edits, added products and deletions will be undone.')) return;
    data = blank();
    Store.write(data);
    toast('Catalogue restored — reloading');
    setTimeout(() => location.reload(), 600);
  });

  /* ---------- command palette --------------------------------------------- */
  const palette = document.getElementById('palette');
  const pInput = document.getElementById('paletteInput');
  const pList = document.getElementById('paletteList');
  const searchOpen = document.getElementById('searchOpen');
  let pSel = 0;
  let pItems = [];

  const SECTIONS = [
    { id: 'dashboard', label: 'Dashboard', icon: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z' },
    { id: 'products', label: 'Products', icon: 'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0l-7.2-7.2A2 2 0 0 1 3 12V5a2 2 0 0 1 2-2h7a2 2 0 0 1 1.4.6l7.2 7.2a2 2 0 0 1 0 2.6z' },
    { id: 'categories', label: 'Departments', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
    { id: 'orders', label: 'Orders', icon: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z' },
    { id: 'appearance', label: 'Appearance', icon: 'M12 3a9 9 0 0 0 0 18z' },
    { id: 'settings', label: 'Settings', icon: 'M12 8v5m0 3.5v.01' }
  ];

  function buildPalette(q) {
    const query = (q || '').trim().toLowerCase();
    const secs = SECTIONS.filter(s => s.label.toLowerCase().includes(query) || !query)
      .map(s => ({ kind: 'sec', label: s.label, meta: 'Section', id: s.id, icon: s.icon }));
    const prods = catalogue()
      .filter(p => !query || (p.name || '').toLowerCase().includes(query) || catName(p.category).toLowerCase().includes(query))
      .slice(0, 6)
      .map(p => ({ kind: 'prod', label: p.name, meta: catName(p.category), id: p.id, icon: null }));
    const items = query ? secs.concat(prods) : secs.concat(prods.slice(0, 4));
    pItems = items;
    pSel = 0;

    if (!items.length) {
      pList.innerHTML = `<li class="palette__empty">Nothing matches “${esc(query)}”.</li>`;
      return;
    }
    pList.innerHTML = items.map((it, i) => `
      <li data-pi="${i}" class="${i === 0 ? 'is-sel' : ''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${it.kind === 'sec' ? `<path d="${it.icon}"/>` : '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0l-7.2-7.2A2 2 0 0 1 3 12V5a2 2 0 0 1 2-2h7a2 2 0 0 1 1.4.6l7.2 7.2a2 2 0 0 1 0 2.6z"/>'}</svg>
        <span>${esc(it.label)}</span>
        <em>${esc(it.meta)}</em>
      </li>`).join('');
  }

  function openPalette() {
    if (!palette) return;
    palette.classList.add('is-open');
    palette.setAttribute('aria-hidden', 'false');
    pInput.value = '';
    buildPalette('');
    document.body.style.overflow = 'hidden';
    setTimeout(() => pInput.focus(), 60);
  }

  function closePalette() {
    if (!palette) return;
    palette.classList.remove('is-open');
    palette.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function runPaletteItem(it) {
    if (!it) return;
    if (it.kind === 'sec') { go(it.id); }
    else { go('products'); openDrawer(it.id); }
    closePalette();
  }

  if (searchOpen) searchOpen.addEventListener('click', openPalette);
  if (pInput) {
    pInput.addEventListener('input', () => buildPalette(pInput.value));
    pInput.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!pItems.length) return;
        pSel = (pSel + (e.key === 'ArrowDown' ? 1 : -1) + pItems.length) % pItems.length;
        pList.querySelectorAll('[data-pi]').forEach(li =>
          li.classList.toggle('is-sel', Number(li.dataset.pi) === pSel));
        const sel = pList.querySelector('.is-sel');
        if (sel && sel.scrollIntoView) { try { sel.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        runPaletteItem(pItems[pSel]);
      }
    });
  }
  if (pList) pList.addEventListener('click', e => {
    const li = e.target.closest('[data-pi]');
    if (li) runPaletteItem(pItems[Number(li.dataset.pi)]);
  });
  document.querySelectorAll('[data-palette-close]').forEach(b => b.addEventListener('click', closePalette));

  /* ---------- keyboard ---------------------------------------------------- */
  document.addEventListener('keydown', e => {
    const typing = /input|textarea|select/i.test((e.target.tagName || ''));
    if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault(); openPalette();
    }
    if (e.key === 'Escape') {
      if (palette && palette.classList.contains('is-open')) closePalette();
      else if (drawer && drawer.classList.contains('is-open')) closeDrawer();
      else if (side && side.classList.contains('is-open')) { side.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
    }
  });

  /* ---------- boot -------------------------------------------------------- */
  function boot() {
    fillCatSelect(prodFilter, true);
    fillCatSelect(els.cat, false);
    const hash = (location.hash || '').replace('#', '');
    go(NAV_LABEL[hash] ? hash : 'dashboard');
    renderProducts();
    renderCategories();
    renderOrders();
    renderAppearance();
    renderSettings();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  // keep multiple tabs in sync
  window.addEventListener('storage', e => {
    if (e.key === KEY || e.key === ORD_KEY) {
      data = Store.read();
      renderProducts();
      renderDashboard();
      if (document.querySelector('[data-panel="orders"].is-active')) renderOrders();
    }
  });
})();
