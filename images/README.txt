VELLORA — images/
================================================================

This folder is where YOUR product photos go.

Right now every product uses stock photos so the site looks complete
straight away. The photo links live in ONE place:

        js/products.js  ->  IMAGE_POOL  (6 photos per department)
        js/products.js  ->  SITE_IMAGES (hero and banner photos)
        index.html      ->  the hero <img> at the top of the page

HOW TO USE YOUR OWN PHOTOS
----------------------------------------------------------------
1. Drop your files in this folder, e.g.

        images/belt-01.jpg
        images/belt-02.jpg
        images/wallet-01.jpg

2. Open js/products.js and change one line of a pool, for example:

        belts: [
          'images/belt-01.jpg',
          'images/belt-02.jpg',
          'images/belt-03.jpg',
          'images/belt-04.jpg',
          'images/belt-05.jpg',
          'images/belt-06.jpg'
        ],

   Keep at least 6 links per department — each product shows 6 plates
   on product.html.

3. To change the big homepage banner, edit the <img class="hero__img">
   tag near the top of index.html and point src to "images/hero.jpg".

Tip: crop product photos to a 4:5 ratio (e.g. 1200 x 1500 px) so every
card in the ledger grid lines up perfectly.
