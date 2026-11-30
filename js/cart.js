/* =========================================================================
   VELLORA — js/cart.js
   -------------------------------------------------------------------------
   Part 1: the `Cart` object — the shopping cart "database" (localStorage)
   Part 2: cart.html      -> renders rows, qty +, -, remove, totals
   Part 3: checkout.php  -> validates the order form, shows the success page
   -------------------------------------------------------------------------
   Loaded on EVERY page (before main.js) so the navbar badge always works.
   ========================================================================= */

const Cart = {

  KEY: 'vellora_cart',   // localStorage key — change it if you like

  /* read the whole cart from localStorage (returns [] if nothing stored) */
  all() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || [];
    } catch (e) {
      return [];   // corrupted data -> start fresh instead of crashing
    }
  },

  /* write the cart back + tell the page to refresh the badge */
  save(items) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(items));
    } catch (e) {
      /* storage blocked (private mode / file:// policy) — the page still works
         for this visit, it just will not remember the bag after a reload */
    }
    document.dispatchEvent(new CustomEvent('cart:change'));
  },

  /* add a product (quantity merges if it is already in the cart) */
  add(id, qty) {
    qty = qty || 1;
    const items = this.all();
    const found = items.find(function (i) { return i.id === id; });
    if (found) { found.qty = Math.min(99, found.qty + qty); }
    else { items.push({ id: id, qty: qty }); }
    this.save(items);
  },

  /* change quantity from the cart page */
  setQty(id, qty) {
    const items = this.all();
    const found = items.find(function (i) { return i.id === id; });
    if (!found) return;
    found.qty = Math.max(1, Math.min(99, qty));
    this.save(items);
  },

  remove(id) {
    this.save(this.all().filter(function (i) { return i.id !== id; }));
  },

  clear() { this.save([]); },

  /* total number of items (used by the navbar badge) */
  count() {
    return this.all().reduce(function (sum, i) { return sum + i.qty; }, 0);
  },

  /* cart rows joined with the real product data from products.js */
  lines() {
    return this.all().map(function (item) {
      const product = findProduct(item.id);      // may be undefined if the id is old
      return product ? { id: item.id, qty: item.qty, product: product } : null;
    }).filter(Boolean);
  },

  subtotal() {
    return this.lines().reduce(function (sum, l) { return sum + l.product.price * l.qty; }, 0);
  },

  /* simple shipping rule: free over ৳5,000, otherwise ৳80 inside Bangladesh */
  shipping() {
    const sub = this.subtotal();
    if (sub === 0) return 0;
    return sub >= 5000 ? 0 : 80;
  },

  total() { return this.subtotal() + this.shipping(); }
};

/* =========================================================================
   cart.html — render the cart table
   ========================================================================= */
function initCartPage() {
  const rowsBox = document.getElementById('cartRows');
  if (!rowsBox) return;                    // not on cart.html -> do nothing

  const emptyBox = document.getElementById('cartEmpty');
  const layout   = document.getElementById('cartLayout');

  function render() {
    const lines = Cart.lines();

    // empty cart state
    if (lines.length === 0) {
      layout.hidden = true;
      emptyBox.hidden = false;
      return;
    }
    layout.hidden = false;
    emptyBox.hidden = true;

    rowsBox.innerHTML = lines.map(function (l) {
      const p = l.product;
      return '' +
        '<div class="cart-row">' +
          '<a href="product.php?id=' + p.id + '">' +
            '<img class="cart-row__img" src="' + p.images[0] + '" alt="' + p.name + '" loading="lazy">' +
          '</a>' +
          '<div>' +
            '<span class="cart-row__cat">' + p.categoryName + '</span>' +
            '<div class="cart-row__name"><a href="product.php?id=' + p.id + '">' + p.name + '</a></div>' +
            '<div class="muted tabular" style="font-size:13px">' + formatPrice(p.price) + ' each</div>' +
          '</div>' +
          '<div class="qty">' +
            '<button type="button" data-act="dec" data-id="' + p.id + '" aria-label="Decrease">−</button>' +
            '<output>' + l.qty + '</output>' +
            '<button type="button" data-act="inc" data-id="' + p.id + '" aria-label="Increase">+</button>' +
          '</div>' +
          '<div class="line-total">' + formatPrice(p.price * l.qty) + '</div>' +
          '<button class="remove-btn" data-act="remove" data-id="' + p.id + '">Remove</button>' +
        '</div>';
    }).join('');

    // totals
    document.getElementById('sumSub').textContent   = formatPrice(Cart.subtotal());
    document.getElementById('sumShip').textContent  = Cart.shipping() === 0 ? 'Free' : formatPrice(Cart.shipping());
    document.getElementById('sumTotal').textContent = formatPrice(Cart.total());
    document.getElementById('cartCountLine').textContent =
      Cart.count() + ' item' + (Cart.count() === 1 ? '' : 's') + ' in your bag';
  }

  // one listener for all qty / remove buttons
  rowsBox.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = btn.dataset.id;
    const line = Cart.lines().find(function (l) { return l.id === id; });
    if (!line) return;

    if (btn.dataset.act === 'inc')    Cart.setQty(id, line.qty + 1);
    if (btn.dataset.act === 'dec')    Cart.setQty(id, line.qty - 1);
    if (btn.dataset.act === 'remove') Cart.remove(id);
    render();
  });

  const clearBtn = document.getElementById('clearCart');
  if (clearBtn) clearBtn.addEventListener('click', function () {
    Cart.clear();
    render();
    showToast('Your bag has been emptied.');
  });

  render();
}

/* =========================================================================
   checkout.php — order form, validation and the success message
   ========================================================================= */
function initCheckoutPage() {
  const form = document.getElementById('checkoutForm');
  if (!form) return;                       // not on checkout.php

  const area   = document.getElementById('checkoutArea');
  const empty  = document.getElementById('checkoutEmpty');
  const done   = document.getElementById('successPanel');
  const itemsBox = document.getElementById('orderItems');

  // A) no products in the bag -> show the "empty" message instead of a form
  function hasItems() { return Cart.lines().length > 0; }

  function paintSummary() {
    itemsBox.innerHTML = Cart.lines().map(function (l) {
      return '<div class="summary__row"><span>' + l.product.name + ' × ' + l.qty +
             '</span><b>' + formatPrice(l.product.price * l.qty) + '</b></div>';
    }).join('');
    document.getElementById('ckSub').textContent   = formatPrice(Cart.subtotal());
    document.getElementById('ckShip').textContent  = Cart.shipping() === 0 ? 'Free' : formatPrice(Cart.shipping());
    document.getElementById('ckTotal').textContent = formatPrice(Cart.total());
  }

  function showForm() {
    empty.hidden = true; area.hidden = false; done.hidden = true;
    paintSummary();
  }

  if (!hasItems()) {
    area.hidden = true; empty.hidden = false; done.hidden = true;
  } else {
    showForm();
  }

  // B) payment radio buttons — visual selected state
  form.querySelectorAll('.pay-option input').forEach(function (input) {
    input.addEventListener('change', function () {
      form.querySelectorAll('.pay-option').forEach(function (o) { o.classList.remove('sel'); });
      input.closest('.pay-option').classList.add('sel');
    });
  });

  // C) validation
  function setError(input, message) {
    const box = document.getElementById('err-' + input.id);
    if (message) {
      input.classList.add('is-invalid');
      if (box) box.textContent = message;
      return false;
    }
    input.classList.remove('is-invalid');
    if (box) box.textContent = '';
    return true;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();                     // no backend — nothing to send to
    if (!hasItems()) return;

    const name    = form.elements['name'];
    const phone   = form.elements['phone'];
    const address = form.elements['address'];
    const payment = form.querySelector('input[name="payment"]:checked');

    let ok = true;
    ok = setError(name, name.value.trim().length < 3 ? 'Please enter your full name.' : '') && ok;
    ok = setError(phone, /^[0-9+\-\s]{8,17}$/.test(phone.value.trim()) ? '' : 'Enter a valid phone number.') && ok;
    ok = setError(address, address.value.trim().length < 8 ? 'Please enter your full delivery address.' : '') && ok;

    const payBox = document.getElementById('err-payment');
    if (!payment) {
      payBox.textContent = 'Choose a payment method.';
      ok = false;
    } else { payBox.textContent = ''; }

    if (!ok) {                                   // stop here, fields are highlighted
      const firstBad = form.querySelector('.is-invalid');
      if (firstBad) firstBad.focus();
      return;
    }

    // D) build the success message and clear the cart
    const orderId = 'VLR-' + Date.now().toString(36).toUpperCase().slice(-6);
    const total   = Cart.total();
    const subtotal = Cart.subtotal();
    const shipping = Cart.shipping();
    const itemsCount = Cart.count();
    const lines = Cart.lines().map(function (l) {
      return {
        id: l.product.id,
        name: l.product.name,
        price: l.product.price,
        qty: l.qty,
        subtotal: l.product.price * l.qty
      };
    });

    const payload = {
      id: orderId,
      customer_name: name.value.trim(),
      phone: phone.value.trim(),
      email: (form.elements['email'] ? form.elements['email'].value.trim() : ''),
      address: address.value.trim(),
      city: (form.elements['city'] ? form.elements['city'].value.trim() : 'Dhaka'),
      note: (form.elements['notes'] ? form.elements['notes'].value.trim() : ''),
      payment_method: payment.value,
      subtotal: subtotal,
      shipping: shipping,
      total: total,
      item_count: itemsCount,
      items: lines
    };

    // Save order to SQLite backend via PHP OOP API
    fetch('api.php?action=orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(function (err) {
      console.error('Failed to save order to API:', err);
    });

    // Also mirror to localStorage so admin.js / existing local stores keep working seamlessly
    try {
      const curOrd = JSON.parse(localStorage.getItem('vellora_orders') || '[]');
      curOrd.unshift(payload);
      localStorage.setItem('vellora_orders', JSON.stringify(curOrd));
    } catch (e) {}

    document.getElementById('okId').textContent      = orderId;
    document.getElementById('okName').textContent    = name.value.trim();
    document.getElementById('okPhone').textContent   = phone.value.trim();
    document.getElementById('okTotal').textContent   = formatPrice(total);
    document.getElementById('okPay').textContent     = payment.value;
    document.getElementById('okItems').textContent   = Cart.count();

    area.hidden = true; empty.hidden = true; done.hidden = false;
    Cart.clear();                                 // order placed -> empty the bag
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* Boot the page logic once the HTML is parsed */
document.addEventListener('DOMContentLoaded', function () {
  initCartPage();
  initCheckoutPage();
});
