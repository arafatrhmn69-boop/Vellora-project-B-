<?php
require_once __DIR__ . '/src/AppController.php';
$app = new AppController();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Product — Vellora</title>
  <meta name="description" content="Product detail: photos, specification table, quantity, add to cart and order.">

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

<!-- ================= PRODUCT (filled by js/main.js from ?id=) ================= -->
<main class="section section--tight" style="padding-top:calc(var(--nav-h) + 34px)">
  <div class="container">

    <nav class="crumbs" style="margin-bottom:22px">
      <a href="index.php">Home</a> / <a href="products.php">Products</a> / <a href="products.php" id="pdCrumb">Category</a>
    </nav>

    <!-- everything below disappears if the ?id= does not exist -->
    <div id="pdMain">
      <div class="pd">

        <!-- 1. thumbnail film-strip -->
        <div class="pd-rail" id="pdRail"><!-- 6 thumbnails from js/main.js --></div>

        <!-- 2. main plate -->
        <div class="pd-plate" id="pdPlate">
          <img id="pdMainImg" src="" alt="Product photo">
          <span class="pd-plate__count" id="pdCount">Plate 1 / 6</span>
        </div>

        <!-- 3. information + order panel -->
        <aside>
          <div class="pd-info">
            <span class="pd-tag" id="pdTag">Bestseller</span>
            <a class="label" id="pdCat" href="products.php">Category</a>
            <h1 id="pdName">Product name</h1>
            <div class="pd-rating" id="pdRating"></div>
            <div class="pd-price" id="pdPrice"></div>
            <p class="pd-desc" id="pdDesc"></p>
          </div>

          <div class="order-panel mt-4">
            <h3>Order this piece</h3>

            <div class="order-row"><span>Inside Dhaka</span><b>24 hours &middot; ৳80</b></div>
            <div class="order-row"><span>Outside Dhaka</span><b>48 hours &middot; ৳80</b></div>
            <div class="order-row"><span>Orders over ৳5,000</span><b>Delivery free</b></div>
            <div class="order-row"><span>Payment</span><b>bKash &middot; Nagad &middot; Card &middot; COD</b></div>

            <div class="d-flex align-items-center gap-3 flex-wrap mt-4">
              <div class="qty">
                <button type="button" id="qtyMinus" aria-label="Decrease quantity">&minus;</button>
                <output id="qtyValue">1</output>
                <button type="button" id="qtyPlus" aria-label="Increase quantity">+</button>
              </div>
              <span class="muted" style="font-size:11.5px;letter-spacing:.14em;text-transform:uppercase">In stock &middot; ships today</span>
            </div>

            <div class="d-grid gap-2 mt-4">
              <button type="button" class="btn-v btn-block" id="pdAdd">Add to cart</button>
              <button type="button" class="btn-v btn-ghost btn-block" id="pdOrder">Order now</button>
            </div>

            <p class="pill-note mt-4">Seven-day returns, collected from your door.</p>
            <p class="pill-note mt-2">Genuine product, Vellora guarantee card in the box.</p>
          </div>
        </aside>
      </div>

      <!-- specification table + delivery notes -->
      <div class="row g-5 mt-5 pt-4">
        <div class="col-lg-7">
          <span class="label">Specification</span>
          <h2 class="sec-head__title" style="margin:14px 0 4px">Details &amp; materials</h2>
          <table class="spec-table">
            <tbody id="pdSpecs"><!-- rows from js/main.js --></tbody>
          </table>
        </div>

        <div class="col-lg-5">
          <span class="label">Delivery &amp; care</span>
          <h2 class="sec-head__title" style="margin:14px 0 14px">In the box</h2>
          <p class="lede">Each Vellora piece is packed in a cotton dust pouch with a printed care card.
            Orders placed before 4 pm are dispatched the same day.</p>
          <ul class="list-unstyled mt-4">
            <li class="pill-note mb-2">Free delivery on orders over ৳5,000</li>
            <li class="pill-note mb-2">Cash on delivery nationwide in Bangladesh</li>
            <li class="pill-note mb-2">7-day easy returns, no restocking fee</li>
            <li class="pill-note mb-2">2-year warranty on watches and hardware</li>
            <li class="pill-note mb-2">Need help? Call +880 1700 000000</li>
          </ul>
        </div>
      </div>

      <!-- related products -->
      <section class="section section--tight">
        <div class="sec-head">
          <div class="sec-head__stack">
            <span class="label">Same department</span>
            <h2 class="sec-head__title">You may also like</h2>
          </div>
          <div class="sec-head__rule"></div>
          <a class="sec-head__link" href="products.php">All products</a>
        </div>
        <div class="ledger" id="pdRelated"><!-- cards from js/main.js --></div>
      </section>
    </div>

    <!-- unknown or missing ?id= -->
    <div class="empty" id="pdMissing" hidden>
      <h3>That product is not in the catalogue</h3>
      <p>The link may be old. Browse the departments instead.</p>
      <a class="btn-v" href="products.php">Back to all products</a>
    </div>

  </div>
</main>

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
