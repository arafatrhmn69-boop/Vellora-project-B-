/* =========================================================================
   VELLORA — js/main.js
   -------------------------------------------------------------------------
   Runs on every page:
     1. navbar (active link, scroll state, cart badge)
     2. reusable product card + grid renderer
     3. listing logic: search, category filter, sort (products/categories/gym)
     4. product.php detail page: gallery, qty, add to cart, related items
     5. toast, scroll reveal, footer year, newsletter
   Loaded LAST, after products.js and cart.js.
   ========================================================================= */

/* ---------- 1. Small shared helpers ----------------------------------- */

/* Turn a product into its HTML card (used on every listing page) */
function cardHTML(p) {
  return '' +
    '<article class="p-card reveal">' +
      '<a class="p-card__media" href="product.php?id=' + p.id + '">' +
        (p.tag ? '<span class="p-card__tag">' + p.tag + '</span>' : '') +
        '<img src="' + p.images[0] + '" alt="' + p.name + '" loading="lazy">' +
      '</a>' +
      '<div class="p-card__body">' +
        '<span class="p-card__cat">' + p.categoryName + '</span>' +
        '<h3 class="p-card__name"><a href="product.php?id=' + p.id + '">' + p.name + '</a></h3>' +
        '<div class="p-card__meta">' +
          '<span class="price">' + formatPrice(p.price) + '</span>' +
          '<button type="button" class="quick-add" data-add="' + p.id + '">Add</button>' +
        '</div>' +
      '</div>' +
    '</article>';
}

/* Render a list of products into a container + observe the reveal animation */
function renderGrid(container, list) {
  container.innerHTML = list.map(cardHTML).join('');
  observeReveals();
}

/* Draw a category card (categories.php + homepage) */
function catCardHTML(c) {
  const count = products.filter(function (p) { return p.category === c.id; }).length;
  const img = (IMAGE_POOL[c.id] || [])[0];
  return '' +
    '<a class="cat-card reveal" href="products.php?cat=' + c.id + '">' +
      '<div class="cat-card__media"><img src="' + img + '" alt="' + c.name + '" loading="lazy"></div>' +
      '<span class="cat-card__no">' + c.no + '</span>' +
      '<div class="cat-card__body">' +
        '<h3 class="cat-card__name">' + c.name + '</h3>' +
        '<p class="cat-card__blurb">' + c.blurb + '</p>' +
        '<span class="cat-card__count"><span>' + count + ' products</span><span>View →</span></span>' +
      '</div>' +
    '</a>';
}

/* ---------- 2. Toast --------------------------------------------------- */
let toastTimer = null;
function showToast(message) {
  let el = document.querySelector('.toast-v');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast-v';
    document.body.appendChild(el);
  }
  el.innerHTML = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
}

/* ---------- 3. Scroll reveal ------------------------------------------ */
let revealObserver = null;
function observeReveals() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  }
  document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { revealObserver.observe(el); });
}

/* ---------- 4. Navbar -------------------------------------------------- */
function updateCartBadge() {
  const badge = document.querySelector('.cart-count');
  if (!badge) return;
  const n = Cart.count();
  badge.textContent = n;
  badge.style.display = n > 0 ? 'inline-flex' : 'none';
  badge.classList.remove('bump');
  void badge.offsetWidth;         // restart the animation
  badge.classList.add('bump');
}

function initNav() {
  // highlight the link of the page we are on
  const here = (location.pathname.split('/').pop() || 'index.php').toLowerCase();
  document.querySelectorAll('[data-nav]').forEach(function (a) {
    const target = a.dataset.nav;
    const active = target === here ||
      (target === 'categories.php' && here === 'categories.php') ||
      (target === 'products.php' && (here === 'product.php' || here === 'products.php'));
    a.classList.toggle('active', active);
  });

  // transparent navbar while the homepage hero is at the top
  const nav = document.querySelector('.site-nav');
  const hasHero = !!document.querySelector('.hero');
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('is-top', hasHero && window.scrollY < 40);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // navbar search box -> products.php?q=...
  const navSearch = document.getElementById('navSearch');
  if (navSearch) {
    navSearch.addEventListener('submit', function (e) {
      e.preventDefault();
      const q = navSearch.querySelector('input').value.trim();
      location.href = 'products.php' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
  }

  document.addEventListener('cart:change', updateCartBadge);
  updateCartBadge();
}

/* ---------- 5. Homepage ----------------------------------------------- */
function initHome() {
  const indexStrip = document.getElementById('heroIndex');
  if (indexStrip) {
    // build the drifting contents strip (duplicated once for a seamless loop)
    const one = CATEGORIES.map(function (c) {
      return '<a class="marquee__item" href="products.php?cat=' + c.id + '">' +
             '<span class="marquee__no">' + c.no + '</span>' + c.name + '</a>';
    }).join('');
    indexStrip.innerHTML = one + one;
  }

  const catBox = document.getElementById('homeCats');
  if (catBox) catBox.innerHTML = CATEGORIES.map(catCardHTML).join('');

  // fill the hero counter straight from the catalogue (never out of date)
  const stat = document.getElementById('statProducts');
  if (stat) stat.textContent = products.length;

  const feat = document.getElementById('homeFeatured');
  if (feat) {
    // one bestseller from each of the first eight departments
    const picks = CATEGORIES.map(function (c) {
      return products.find(function (p) { return p.category === c.id && p.featured; });
    }).filter(Boolean).slice(0, 8);
    renderGrid(feat, picks);
  }

  const news = document.getElementById('newsletterForm');
  if (news) news.addEventListener('submit', function (e) {
    e.preventDefault();
    const emailInput = news.querySelector('input[type="email"]');
    const emailVal = emailInput ? emailInput.value : '';
    if (emailVal) {
      fetch('api.php?action=newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailVal })
      }).catch(function () {});
    }
    news.reset();
    showToast('Thank you — you are on the <b>Vellora</b> list.');
  });
}

/* ---------- 6. categories.php ---------------------------------------- */
function initCategoriesPage() {
  const box = document.getElementById('catGrid');
  if (!box) return;
  const input = document.getElementById('catSearch');
  const count = document.getElementById('catCount');

  function paint() {
    const q = (input.value || '').toLowerCase().trim();
    const list = CATEGORIES.filter(function (c) {
      return !q || c.name.toLowerCase().indexOf(q) > -1 || c.blurb.toLowerCase().indexOf(q) > -1;
    });
    box.innerHTML = list.map(catCardHTML).join('');
    count.textContent = list.length + ' of ' + CATEGORIES.length + ' departments';
    document.getElementById('catEmpty').hidden = list.length > 0;
    observeReveals();
  }
  input.addEventListener('input', paint);
  paint();
}

/* ---------- 7. products.php (+ gym.php) ------------------------------ */
function initListingPage(options) {
  const box = document.getElementById('grid');
  if (!box) return;

  const isGym = !!options.gym;
  const base = isGym ? products.filter(function (p) { return p.category === 'gym'; }) : products;

  const params   = new URLSearchParams(location.search);
  let activeCat  = isGym ? 'gym' : (params.get('cat') || 'all');
  let activeSub  = 'all';
  let query      = params.get('q') || '';
  let sort       = 'featured';

  // --- chips (categories, or gym sub-groups on gym.php) ---
  const chipBox = document.getElementById('chips');
  if (chipBox) {
    const chips = isGym
      ? [{ id: 'all', name: 'Everything' }].concat(
          Array.from(new Set(base.map(function (p) { return p.sub; }).filter(Boolean)))
               .map(function (s) { return { id: s, name: s }; }))
      : [{ id: 'all', name: 'All products' }].concat(
          CATEGORIES.map(function (c) { return { id: c.id, name: c.name }; }));

    chipBox.innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip' + (c.id === (isGym ? activeSub : activeCat) ? ' active' : '') +
             '" data-chip="' + c.id + '">' + c.name + '</button>';
    }).join('');

    chipBox.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-chip]');
      if (!btn) return;
      if (isGym) activeSub = btn.dataset.chip; else activeCat = btn.dataset.chip;
      chipBox.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('active'); });
      btn.classList.add('active');
      paint();
    });
  }

  // --- search + sort controls ---
  const search = document.getElementById('searchInput');
  if (search) { search.value = query; search.addEventListener('input', function () { query = search.value; paint(); }); }

  const sortSel = document.getElementById('sortSelect');
  if (sortSel) sortSel.addEventListener('change', function () { sort = sortSel.value; paint(); });

  function paint() {
    let list = base.slice();

    if (!isGym && activeCat !== 'all') list = list.filter(function (p) { return p.category === activeCat; });
    if (isGym && activeSub !== 'all')  list = list.filter(function (p) { return p.sub === activeSub; });

    const q = query.toLowerCase().trim();
    if (q) {
      list = list.filter(function (p) {
        return p.name.toLowerCase().indexOf(q) > -1 ||
               p.description.toLowerCase().indexOf(q) > -1 ||
               p.categoryName.toLowerCase().indexOf(q) > -1 ||
               (p.sub && p.sub.toLowerCase().indexOf(q) > -1);
      });
    }

    if (sort === 'low')       list.sort(function (a, b) { return a.price - b.price; });
    if (sort === 'high')      list.sort(function (a, b) { return b.price - a.price; });
    if (sort === 'name')      list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (sort === 'featured')  list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });

    renderGrid(box, list);

    const label = document.getElementById('resultLine');
    if (label) {
      const catName = isGym ? 'Gym Accessories'
        : (activeCat === 'all' ? 'All products'
           : (findCategory(activeCat) ? findCategory(activeCat).name : 'All products'));
      label.textContent = list.length + ' result' + (list.length === 1 ? '' : 's') +
        ' · ' + catName + (q ? ' · “' + q + '”' : '');
    }

    const empty = document.getElementById('gridEmpty');
    if (empty) empty.hidden = list.length > 0;
    box.hidden = list.length === 0;
  }

  paint();
}

/* ---------- 8. product.php ------------------------------------------- */
function initProductPage() {
  const plate = document.getElementById('pdPlate');
  if (!plate) return;

  const id = new URLSearchParams(location.search).get('id');
  const product = id ? findProduct(id) : null;

  // --- unknown product -> friendly 404 state ---
  if (!product) {
    document.getElementById('pdMain').hidden = true;
    document.getElementById('pdMissing').hidden = false;
    return;
  }

  document.title = product.name + ' — Vellora';

  // --- gallery: 6 plates, vertical thumbnail rail ---
  const mainImg  = document.getElementById('pdMainImg');
  const rail     = document.getElementById('pdRail');
  const counter  = document.getElementById('pdCount');

  mainImg.src = product.images[0];
  mainImg.alt = product.name;
  counter.textContent = 'Plate 1 / ' + product.images.length;

  rail.innerHTML = product.images.map(function (src, i) {
    return '<button type="button" class="pd-thumb' + (i === 0 ? ' active' : '') + '" data-i="' + i + '" ' +
           'aria-label="Photo ' + (i + 1) + '"><img src="' + src + '" alt="' + product.name + ' photo ' + (i + 1) + '"></button>';
  }).join('');

  rail.addEventListener('click', function (e) {
    const btn = e.target.closest('.pd-thumb');
    if (!btn) return;
    const i = Number(btn.dataset.i);
    mainImg.src = product.images[i];
    counter.textContent = 'Plate ' + (i + 1) + ' / ' + product.images.length;
    rail.querySelectorAll('.pd-thumb').forEach(function (t) { t.classList.remove('active'); });
    btn.classList.add('active');
  });

  // --- text blocks ---
  document.getElementById('pdCat').textContent = product.categoryName;
  document.getElementById('pdCat').href = 'products.php?cat=' + product.category;
  document.getElementById('pdName').textContent = product.name;
  document.getElementById('pdDesc').textContent = product.description;
  document.getElementById('pdPrice').textContent = formatPrice(product.price);
  document.getElementById('pdRating').textContent =
    '★ ' + product.rating.toFixed(1) + '  (' + product.reviews + ' reviews)';
  if (product.tag) document.getElementById('pdTag').textContent = product.tag;
  else document.getElementById('pdTag').hidden = true;

  // breadcrumb
  document.getElementById('pdCrumb').textContent = product.categoryName;
  document.getElementById('pdCrumb').href = 'products.php?cat=' + product.category;

  // --- specification table ---
  document.getElementById('pdSpecs').innerHTML = product.specs.map(function (row) {
    return '<tr><th>' + row[0] + '</th><td>' + row[1] + '</td></tr>';
  }).join('');

  // --- quantity selector ---
  const qtyOut = document.getElementById('qtyValue');
  let qty = 1;
  document.getElementById('qtyMinus').addEventListener('click', function () { qty = Math.max(1, qty - 1); qtyOut.textContent = qty; });
  document.getElementById('qtyPlus').addEventListener('click',  function () { qty = Math.min(99, qty + 1); qtyOut.textContent = qty; });

  // --- add to cart + order now ---
  document.getElementById('pdAdd').addEventListener('click', function () {
    Cart.add(product.id, qty);
    showToast('<b>' + product.name + '</b> added to your bag.');
  });

  document.getElementById('pdOrder').addEventListener('click', function () {
    Cart.add(product.id, qty);
    location.href = 'checkout.php';
  });

  // --- related products (same department, not this one) ---
  const related = products.filter(function (p) {
    return p.category === product.category && p.id !== product.id;
  }).slice(0, 4);
  const relBox = document.getElementById('pdRelated');
  if (relBox && related.length) renderGrid(relBox, related);
}

/* ---------- 9. "Add" button on every product card ----------------------- */
function initQuickAdd() {
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    const product = findProduct(btn.dataset.add);
    if (!product) return;
    Cart.add(product.id, 1);                       // saved to localStorage
    showToast('<b>' + product.name + '</b> added to your bag.');
  });
}

/* ---------- 10. Boot ---------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  initNav();
  initQuickAdd();
  initHome();
  initCategoriesPage();
  initListingPage({ gym: document.body.dataset.page === 'gym' });
  initProductPage();
  observeReveals();

  // footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
