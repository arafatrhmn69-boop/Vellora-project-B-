<?php
require_once __DIR__ . '/src/AppController.php';
$app = new AppController();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gym Accessories — Vellora</title>
  <meta name="description" content="Vellora gym accessories: lifting gloves, thermal inners, wrist wraps, knee sleeves, straps, rollers, shakers and gym bags.">

  <meta name="theme-color" content="#0C0C0D">
  <script src="js/theme.js"></script>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  <link href="css/style.css" rel="stylesheet">
  <style>
    /* gym-only: full-bleed banner with the plate offset to the right */
    .gym-hero { position: relative; margin-top: var(--nav-h); min-height: 58vh; display: flex; align-items: flex-end;
                background: #000; overflow: hidden; border-bottom: 1px solid var(--line); }
    .gym-hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .5; }
    .gym-hero::after { content: ""; position: absolute; inset: 0;
                background: linear-gradient(100deg, rgba(12,12,13,.96) 20%, rgba(12,12,13,.35) 100%); }
    .gym-hero__inner { position: relative; z-index: 2; padding: clamp(50px,7vw,90px) 0 clamp(38px,5vw,60px); }
    .gym-hero h1 { font-size: clamp(2.8rem, 7vw, 6rem); font-weight: 300; letter-spacing: -.015em; margin: 16px 0 18px; }
    .gym-hero h1 em { font-style: italic; color: var(--gold); }
  </style>
</head>

<!-- `data-page="gym"` tells js/main.js to filter the gym department only -->
<body data-page="gym">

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

<!-- ================= GYM BANNER ================= -->
<header class="gym-hero">
  <img src="https://images.pexels.com/photos/6296116/pexels-photo-6296116.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1400&w=2000" alt="Dumbbells and boxing gloves on the gym floor">
  <div class="container gym-hero__inner">
    <nav class="crumbs"><a href="index.php">Home</a> / <a href="products.php?cat=gym">Gym Accessories</a></nav>
    <span class="label" style="margin-top:16px;display:inline-flex">Department 11 &middot; The gym floor</span>
    <h1>Everything the gym<br><em>asks of you.</em></h1>
    <p class="lede">Gloves, thermal inners, supports, recovery tools, shakers and bags — the full kit,
      tested in Dhaka training halls before it reaches this page.</p>
  </div>
</header>

<!-- ================= SUB-CATEGORY FILTER ================= -->
<div class="filter-bar">
  <div class="container d-flex flex-wrap align-items-center justify-content-between gap-3">
    <!-- chips are sub-groups: Gloves, Support, Equipment... (built by js/main.js) -->
    <div class="chips" id="chips"></div>
    <div class="d-flex flex-wrap gap-3">
      <div class="field-inline">
        <input type="search" id="searchInput" placeholder="Search gym gear" aria-label="Search gym gear">
      </div>
      <div class="field-inline">
        <select id="sortSelect" aria-label="Sort gym products">
          <option value="featured">Sort: Featured</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
          <option value="name">Name: A–Z</option>
        </select>
      </div>
    </div>
  </div>
</div>

<!-- ================= GYM PRODUCT LEDGER ================= -->
<section class="section section--tight">
  <div class="container">
    <div class="result-line" id="resultLine"></div>
    <div class="ledger" id="grid"><!-- cards rendered by js/main.js --></div>

    <div class="empty" id="gridEmpty" hidden>
      <h3>Nothing in that drawer</h3>
      <p>Try another keyword or pick “Everything”.</p>
      <a class="btn-v" href="gym.php">Reset the gym floor</a>
    </div>
  </div>
</section>

<!-- ================= IVORY KIT CHECKLIST ================= -->
<section class="section paper">
  <div class="container">
    <div class="sec-head">
      <div class="sec-head__stack">
        <span class="label">Before you train</span>
        <h2 class="sec-head__title">The complete kit checklist</h2>
      </div>
      <div class="sec-head__rule"></div>
    </div>

    <div class="pledge">
      <div><span class="num">01 &middot; Grip</span><h4>Gloves &amp; straps</h4><p>Pro Lifting Gloves for pulling days, Lifting Straps when the bar outgrips your hands.</p></div>
      <div><span class="num">02 &middot; Warmth</span><h4>Thermal inner</h4><p>Thermal Compression Inner top and legging keep the muscle warm between sets in winter.</p></div>
      <div><span class="num">03 &middot; Support</span><h4>Wrap the joints</h4><p>Wrist Wraps for pressing, 7 mm Knee Sleeves for squats, a 4-inch belt for the heavy triples.</p></div>
      <div><span class="num">04 &middot; Recovery</span><h4>Roll it out</h4><p>90 cm Foam Roller and Ankle Weights for the last ten minutes of every session.</p></div>
      <div><span class="num">05 &middot; Fuel</span><h4>Shaker &amp; bottle</h4><p>Pulse Shaker for post-workout, Aurora bottle for the rest of the day.</p></div>
      <div><span class="num">06 &middot; Carry</span><h4>The duffel</h4><p>40L Gym Duffel with a separate shoe compartment so the floor stays out of your clothes.</p></div>
    </div>

    <div class="split mt-5">
      <div class="split__media reveal">
        <img src="https://images.pexels.com/photos/669578/pexels-photo-669578.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400" alt="Gym essentials flat lay" loading="lazy">
      </div>
      <div class="reveal">
        <span class="label">Why Vellora gym gear</span>
        <h2 class="sec-head__title" style="margin:16px 0 16px">Built for the<br>second rep, not the photo.</h2>
        <p class="lede">Seams are bar-tacked where the load lands. Neoprene is 7 mm, not the 4 mm you find
          in photo-shoot sleeves. Grips are double-stitched and every claim on this page is written in the
          spec table of the product itself.</p>
        <a class="btn-v" href="products.php?cat=gym" style="margin-top:20px">Shop all gym products</a>
      </div>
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
