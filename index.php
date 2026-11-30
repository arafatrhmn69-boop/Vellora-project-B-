<?php
require_once __DIR__ . '/src/AppController.php';
$app = new AppController();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vellora — Premium Accessories for Men &amp; Women</title>
  <meta name="description" content="Vellora: leather belts, wallets, watches, jewellery, shoes, sunglasses, perfumes, socks, punjabis, bottles and gym accessories.">

  <!-- Bootstrap 5 (CDN) + Google Fonts + our stylesheet -->
  <meta name="theme-color" content="#0C0C0D">
  <script src="js/theme.js"></script>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  <link href="css/style.css" rel="stylesheet">
</head>

<body>
<!-- ================= NAVBAR (same on every page) ================= -->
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

<!-- ================= HERO ================= -->
<header class="hero">
  <img class="hero__img" src="https://images.pexels.com/photos/16199085/pexels-photo-16199085.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1400&w=2000" alt="Leather accessories arranged on a dark surface">
  <div class="hero__scrim"></div>

  <div class="container hero__inner">
    <span class="label">Dhaka Atelier &middot; Est. 2019</span>

    <h1 class="display hero__title">Quiet luxury,<br><em>carried daily.</em></h1>

    <p class="lede">Eleven departments of premium accessories — full-grain leather, automatic watches,
      silk panjabi and everything the gym asks of you. Made to be used, not displayed.</p>

    <div class="hero__actions">
      <a class="btn-v" href="products.php">Shop the collection</a>
      <a class="btn-v btn-ghost" href="categories.php">Browse departments</a>
    </div>

    <div class="hero__stats">
      <div class="hero__stat"><b>11</b><span>Departments</span></div>
      <div class="hero__stat"><b id="statProducts">—</b><span>Products</span></div>
      <div class="hero__stat"><b>24h</b><span>Dhaka delivery</span></div>
      <div class="hero__stat"><b>2yr</b><span>Warranty</span></div>
    </div>
  </div>

  <!-- the catalogue contents page, drifting across the bottom -->
  <div class="index-strip"><div class="marquee" id="heroIndex"><!-- filled by js/main.js --></div></div>
</header>

<!-- ================= DEPARTMENTS ================= -->
<section class="section">
  <div class="container">
    <div class="sec-head">
      <div class="sec-head__stack">
        <span class="label">Index 01 &ndash; 11</span>
        <h2 class="sec-head__title">Eleven departments,<br>one house standard</h2>
      </div>
      <div class="sec-head__rule"></div>
      <a class="sec-head__link" href="categories.php">All categories</a>
    </div>

    <div class="cat-grid" id="homeCats"><!-- category cards from js/main.js --></div>
  </div>
</section>

<!-- ================= FEATURED PRODUCTS ================= -->
<section class="section section--tight">
  <div class="container">
    <div class="sec-head">
      <div class="sec-head__stack">
        <span class="label">The plates</span>
        <h2 class="sec-head__title">Featured this season</h2>
      </div>
      <div class="sec-head__rule"></div>
      <a class="sec-head__link" href="products.php">View all products</a>
    </div>

    <div class="ledger" id="homeFeatured"><!-- product cards from js/main.js --></div>
  </div>
</section>

<!-- ================= IVORY "PAPER" SECTION ================= -->
<section class="section paper">
  <div class="container">
    <div class="split">
      <div class="split__media reveal">
        <img src="https://images.pexels.com/photos/4452519/pexels-photo-4452519.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400" alt="Leather being cut by hand in the workshop" loading="lazy">
      </div>
      <div class="reveal">
        <span class="label">The Vellora standard</span>
        <h2 class="sec-head__title" style="margin:16px 0 18px">We buy the hide,<br>not the hype.</h2>
        <p class="lede">Every leather piece starts as vegetable-tanned shoulder, cut by hand and burnished
          twice before it earns the stamp. Our watches are regulated for fifteen days. Our panjabi are
          stitched in Narayanganj and pressed before they are boxed.</p>
        <p class="lede">If it does not survive a year of real use, it does not reach the shelf.</p>
        <a class="btn-v" href="products.php" style="margin-top:22px">See the catalogue</a>
      </div>
    </div>

    <div class="pledge" style="margin-top:clamp(44px,6vw,80px)">
      <div><span class="num">01</span><h4>Materials first</h4><p>Full-grain leather, 18/8 steel, merino, Pima cotton and 18k plating — named openly in every spec table.</p></div>
      <div><span class="num">02</span><h4>Two-day delivery</h4><p>Inside Dhaka within 24 hours, nationwide in 48. Cash on delivery everywhere in Bangladesh.</p></div>
      <div><span class="num">03</span><h4>Seven-day return</h4><p>Change your mind in a week and we collect it from your door, no questions asked.</p></div>
      <div><span class="num">04</span><h4>Real warranty</h4><p>Two years on watches and hardware, six months on gym gear. We repair before we replace.</p></div>
    </div>
  </div>
</section>

<!-- ================= GYM BANNER ================= -->
<section class="section">
  <div class="container">
    <div class="split">
      <div class="reveal">
        <span class="label">Department 11</span>
        <h2 class="sec-head__title" style="margin:16px 0 18px">Everything the gym<br>asks of you.</h2>
        <p class="lede">Gloves with a wrap, thermal inners for 6 a.m., 7 mm knee sleeves, straps, rollers,
          shakers and a duffel that carries all of it. One department, the whole kit.</p>
        <div class="hero__actions" style="margin-top:26px">
          <a class="btn-v" href="gym.php">Open the gym floor</a>
          <a class="btn-v btn-line" href="products.php?cat=gym">See gym products</a>
        </div>
      </div>
      <div class="split__media reveal">
        <img src="https://images.pexels.com/photos/6296116/pexels-photo-6296116.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400" alt="Dumbbells and boxing gloves on the gym floor" loading="lazy">
      </div>
    </div>
  </div>
</section>

<!-- ================= FOOTER (same on every page) ================= -->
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

<!-- Bootstrap JS (only used for the mobile menu) + our three scripts -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="js/products.js"></script>
<script src="js/cart.js"></script>
<script src="js/main.js"></script>
</body>
</html>
