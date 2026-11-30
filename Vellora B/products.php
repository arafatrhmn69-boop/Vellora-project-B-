<?php
require_once __DIR__ . '/src/AppController.php';
$app = new AppController();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>All Products — Vellora</title>
  <meta name="description" content="All Vellora products with category filter, search and price sorting.">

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
    <nav class="crumbs"><a href="index.php">Home</a> / Products</nav>
    <span class="label" style="margin-top:18px;display:inline-flex">The catalogue</span>
    <h1>All products</h1>
    <p class="lede">Every piece Vellora carries, in one ledger. Filter by department, search by name,
      and sort by price. Your selection stays in the bag between visits.</p>
  </div>
</header>

<!-- ================= FILTER BAR (sticky) ================= -->
<div class="filter-bar">
  <div class="container d-flex flex-wrap align-items-center justify-content-between gap-3">
    <!-- category chips, built by js/main.js -->
    <div class="chips" id="chips"></div>

    <div class="d-flex flex-wrap gap-3">
      <div class="field-inline">
        <input type="search" id="searchInput" placeholder="Search products" aria-label="Search products">
      </div>
      <div class="field-inline">
        <select id="sortSelect" aria-label="Sort products">
          <option value="featured">Sort: Featured</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
          <option value="name">Name: A–Z</option>
        </select>
      </div>
    </div>
  </div>
</div>

<!-- ================= PRODUCT LEDGER ================= -->
<section class="section section--tight">
  <div class="container">
    <div class="result-line" id="resultLine"></div>
    <div class="ledger" id="grid"><!-- cards rendered by js/main.js --></div>

    <div class="empty" id="gridEmpty" hidden>
      <h3>Nothing matches that</h3>
      <p>Try another keyword, or clear the department filter.</p>
      <a class="btn-v" href="products.php">Reset the catalogue</a>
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
