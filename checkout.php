<?php
require_once __DIR__ . '/src/AppController.php';
$app = new AppController();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Checkout — Vellora</title>
  <meta name="description" content="Vellora checkout: delivery details, payment method and order confirmation.">

  <meta name="theme-color" content="#0C0C0D">
  <script src="js/theme.js"></script>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  <link href="css/style.css" rel="stylesheet">
</head>

<body>
<!-- ================= NAVBAR ================= -->
<nav class="navbar navbar-expand-lg site-nav fixed-top">
  <div class="container">
    <a class="navbar-brand brand" href="index.php">Vellora<span>&#9670;</span></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navMenu">
      <ul class="navbar-nav nav-links ms-auto">
        <li class="nav-item"><a class="nav-link" data-nav="index.php" href="index.php">Home</a></li>
        <li class="nav-item"><a class="nav-link" data-nav="categories.php" href="categories.php">Categories</a></li>
        <li class="nav-item"><a class="nav-link" data-nav="products.php" href="products.php">Products</a></li>
        <li class="nav-item"><a class="nav-link" data-nav="gym.php" href="gym.php">Gym</a></li>
      </ul>
      <div class="nav-tools">
        <form class="nav-search" id="navSearch" role="search">
          <input type="search" placeholder="Search" aria-label="Search products">
        </form>
        <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="Switch between night and day theme" title="Night / Day theme">
          <span class="theme-toggle__icon theme-toggle__icon--sun" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></span>
          <span class="theme-toggle__icon theme-toggle__icon--moon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></span>
          <span class="theme-toggle__label theme-toggle__label--day">Day</span><span class="theme-toggle__label theme-toggle__label--night">Night</span>
        </button>
        <a class="cart-btn" href="cart.php">
          <span class="lbl">Bag</span><span class="cart-count" style="display:none">0</span>
        </a>
      </div>
    </div>
  </div>
</nav>

<!-- ================= PAGE HEADER ================= -->
<header class="page-head">
  <div class="container">
    <nav class="crumbs"><a href="index.php">Home</a> / <a href="cart.php">Cart</a> / Checkout</nav>
    <span class="label" style="margin-top:18px;display:inline-flex">Final step</span>
    <h1>Checkout</h1>
    <p class="lede">Tell us where to deliver and how you would like to pay. Nothing is charged online —
      a confirmation call follows every order.</p>
  </div>
</header>

<!-- ================= CHECKOUT ================= -->
<section class="section section--tight">
  <div class="container">

    <!-- A. empty bag -->
    <div class="empty" id="checkoutEmpty" hidden>
      <h3>Nothing to check out yet</h3>
      <p>Add a piece or two to your bag first.</p>
      <a class="btn-v" href="products.php">Browse all products</a>
    </div>

    <!-- B. success message (replaces the form after submit) -->
    <div id="successPanel" hidden>
      <div class="success">
        <div class="success__mark">&#10003;</div>
        <span class="label label--plain">Order confirmed</span>
        <h2>Thank you, <span id="okName">friend</span></h2>
        <div class="order-id" id="okId">VLR-000000</div>
        <p class="lede mx-auto" style="max-width:56ch">
          We have received your order and will call <b id="okPhone"></b> within 30 minutes to confirm.
          <span id="okItems">0</span> item(s) &middot; total <b id="okTotal"></b> &middot;
          payment by <b id="okPay">Cash on Delivery</b>.
        </p>
        <p class="muted mt-3">A copy of this confirmation has been sent to your phone by SMS.</p>
        <div class="d-flex gap-3 justify-content-center flex-wrap mt-4">
          <a class="btn-v" href="products.php">Continue shopping</a>
          <a class="btn-v btn-ghost" href="index.php">Back to home</a>
        </div>
      </div>
    </div>

    <!-- C. the order form + summary -->
    <div class="cart-layout" id="checkoutArea">
      <form id="checkoutForm" novalidate>
        <h2 class="sec-head__title" style="font-size:1.9rem;margin-bottom:22px">Delivery details</h2>

        <div class="row g-4">
          <div class="col-md-6">
            <label class="form-label" for="name">Full name *</label>
            <input class="form-control" type="text" id="name" name="name" placeholder="e.g. Rafiul Ahmed" autocomplete="name">
            <div class="invalid-feedback" id="err-name"></div>
          </div>

          <div class="col-md-6">
            <label class="form-label" for="phone">Phone number *</label>
            <input class="form-control" type="tel" id="phone" name="phone" placeholder="01XXX-XXXXXX" autocomplete="tel">
            <div class="invalid-feedback" id="err-phone"></div>
          </div>

          <div class="col-12">
            <label class="form-label" for="address">Delivery address *</label>
            <textarea class="form-control" id="address" name="address" rows="3" placeholder="House, road, area, landmark"></textarea>
            <div class="invalid-feedback" id="err-address"></div>
          </div>

          <div class="col-md-6">
            <label class="form-label" for="city">City / district</label>
            <select class="form-select" id="city" name="city">
              <option>Dhaka</option>
              <option>Chattogram</option>
              <option>Sylhet</option>
              <option>Khulna</option>
              <option>Rajshahi</option>
              <option>Barishal</option>
              <option>Rangpur</option>
              <option>Mymensingh</option>
            </select>
          </div>

          <div class="col-md-6">
            <label class="form-label" for="email">Email (optional)</label>
            <input class="form-control" type="email" id="email" name="email" placeholder="you@example.com" autocomplete="email">
          </div>

          <div class="col-12">
            <label class="form-label" for="notes">Order note (optional)</label>
            <textarea class="form-control" id="notes" name="notes" rows="2" placeholder="Gift wrap, colour preference, best time to call…"></textarea>
          </div>
        </div>

        <h2 class="sec-head__title" style="font-size:1.9rem;margin:38px 0 20px">Payment method</h2>

        <label class="pay-option sel">
          <input type="radio" name="payment" value="bKash" checked>
          <span><b>bKash</b><span>Send to 01700-000000 — we confirm on the call</span></span>
        </label>
        <label class="pay-option">
          <input type="radio" name="payment" value="Nagad">
          <span><b>Nagad</b><span>Send money, then share the transaction ID</span></span>
        </label>
        <label class="pay-option">
          <input type="radio" name="payment" value="Card (Visa / Mastercard)">
          <span><b>Credit or debit card</b><span>Visa and Mastercard, processed on delivery call</span></span>
        </label>
        <label class="pay-option">
          <input type="radio" name="payment" value="Cash on Delivery">
          <span><b>Cash on delivery</b><span>Pay the rider — available nationwide in Bangladesh</span></span>
        </label>
        <div class="invalid-feedback d-block" id="err-payment"></div>

        <button class="btn-v btn-block mt-4" type="submit">Place the order</button>
        <p class="muted mt-3 mb-0" style="font-size:12.5px">
          By placing this order you agree to our seven-day return policy. No payment is taken on this page.
        </p>
      </form>

      <aside class="summary">
        <h3>Your order</h3>
        <div id="orderItems"><!-- lines rendered by js/cart.js --></div>
        <div class="summary__row"><span>Subtotal</span><b id="ckSub">৳ 0</b></div>
        <div class="summary__row"><span>Delivery</span><b id="ckShip">৳ 0</b></div>
        <div class="summary__total">
          <span>Total</span>
          <b id="ckTotal">৳ 0</b>
        </div>
        <p class="pill-note mt-2">Free delivery on orders over ৳5,000.</p>
        <p class="pill-note mt-2">7-day returns, collected from your door.</p>
        <a class="btn-v btn-line btn-block mt-3" href="cart.php">Edit the bag</a>
      </aside>
    </div>

  </div>
</section>

<!-- ================= FOOTER ================= -->
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="brand">Vellora</div>
        <p>Premium accessories for men and women, chosen and made in Bangladesh since 2019.
           Leather, steel, silk and everything in between.</p>
        <form class="newsletter" id="newsletterForm">
          <input type="email" placeholder="Email address for the seasonal list" required>
          <button type="submit">Join</button>
        </form>
      </div>
      <div>
        <h5>Shop</h5>
        <ul>
          <li><a href="products.php?cat=belts">Leather Belts</a></li>
          <li><a href="products.php?cat=wallets">Wallets</a></li>
          <li><a href="products.php?cat=watches">Watches</a></li>
          <li><a href="products.php?cat=punjabis">Punjabis</a></li>
          <li><a href="gym.php">Gym Accessories</a></li>
        </ul>
      </div>
      <div>
        <h5>Help</h5>
        <ul>
          <li><a href="cart.php">Your bag</a></li>
          <li><a href="checkout.php">Checkout</a></li>
          <li><a href="categories.php">All departments</a></li>
          <li><a href="products.php">Search products</a></li>
          <li><a href="#footer">Returns &amp; warranty</a></li>
          <li><a href="admin.php">Admin panel</a></li>
        </ul>
      </div>
      <div>
        <h5>Studio</h5>
        <p>House 42, Road 11<br>Banani, Dhaka 1213<br>+880 1700 000000<br>hello@vellora.com.bd</p>
      </div>
    </div>
    <div class="footer-bottom" id="footer">
      <span>&copy; <span id="year"></span> Vellora &mdash; all rights reserved</span>
      <span>bKash &middot; Nagad &middot; Visa &middot; Mastercard &middot; Cash on delivery</span>
    </div>
    <div class="footer-word" aria-hidden="true">VELLORA</div>
  </div>
</footer>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="js/products.js"></script>
<script src="js/cart.js"></script>
<script src="js/main.js"></script>
</body>
</html>
