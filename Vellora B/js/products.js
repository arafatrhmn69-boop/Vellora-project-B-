/* =========================================================================
   VELLORA — js/products.js
   -------------------------------------------------------------------------
   Everything the shop sells lives in this ONE file:
     1. CURRENCY      -> change the price symbol here
     2. CATEGORIES    -> the 11 departments of the shop
     3. IMAGE_POOL    -> 6 photos per category (swap for your own /images)
     4. SPECS         -> the specification table shown on product.html
     5. SEEDS         -> name, price, description of every product
     6. products[]    -> the final JavaScript array the whole site reads
   -------------------------------------------------------------------------
   NOTE: no server, no database. This file is a plain <script>, so it works
   by double-clicking index.html in VS Code.
   ========================================================================= */

/* 1. Currency symbol — change to '$', '€', '₹' ... whatever you need */
const CURRENCY = '৳'; // Bangladeshi Taka

/* 2. The 11 categories. `no` is the catalogue number used in the hero index */
const CATEGORIES = [
  { id: 'belts',     no: '01', name: 'Leather Belts',    blurb: 'Full-grain & bridle leather, burnished by hand.' },
  { id: 'wallets',   no: '02', name: 'Wallets',          blurb: 'Premium cow leather and horse leather, slim-cut.' },
  { id: 'watches',   no: '03', name: 'Watches',          blurb: 'Automatic, chronograph and field movements.' },
  { id: 'jewellery', no: '04', name: 'Jewellery',        blurb: 'Gold-plated pieces for men and women.' },
  { id: 'shoes',     no: '05', name: 'Shoes',            blurb: 'Oxfords, loafers, boots and everyday trainers.' },
  { id: 'sunglasses',no: '06', name: 'Sunglasses',       blurb: 'UV400 lenses in aviator, cat-eye and square.' },
  { id: 'perfumes',  no: '07', name: 'Perfumes',         blurb: 'Premium EDP and EDT concentrates, 50–100ml.' },
  { id: 'socks',     no: '08', name: 'Socks',            blurb: 'Pima cotton, merino and bamboo, mercerised.' },
  { id: 'punjabis',  no: '09', name: 'Punjabis',         blurb: 'Premium panjabi in silk, linen and cotton.' },
  { id: 'bottles',   no: '10', name: 'Water Bottles',    blurb: 'Vacuum steel, glass and copper, 500ml–1.2L.' },
  { id: 'gym',       no: '11', name: 'Gym Accessories',  blurb: 'Gloves, thermal inners, supports and equipment.' }
];

/* 3. Photo pools — 6 images per category.
   These are stock photos (Pexels) so the layout looks real on day one.
   To use your own photos: drop files into images/ and replace the URLs. */
const PX = 'https://images.pexels.com/photos/';
const PXQ = '?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940';

const IMAGE_POOL = {
  belts: [
    PX + '9807759/pexels-photo-9807759.jpeg' + PXQ,
    PX + '9807758/pexels-photo-9807758.jpeg' + PXQ,
    PX + '9807760/pexels-photo-9807760.jpeg' + PXQ,
    PX + '302854/pexels-photo-302854.jpeg' + PXQ,
    PX + '37471990/pexels-photo-37471990.jpeg' + PXQ,
    PX + '31959214/pexels-photo-31959214.jpeg' + PXQ
  ],
  wallets: [
    PX + '33242820/pexels-photo-33242820.jpeg' + PXQ,
    PX + '13706810/pexels-photo-13706810.jpeg' + PXQ,
    PX + '9807758/pexels-photo-9807758.jpeg' + PXQ,
    PX + '302854/pexels-photo-302854.jpeg' + PXQ,
    PX + '9807760/pexels-photo-9807760.jpeg' + PXQ,
    PX + '37471990/pexels-photo-37471990.jpeg' + PXQ
  ],
  watches: [
    PX + '16739804/pexels-photo-16739804.jpeg' + PXQ,
    PX + '29638625/pexels-photo-29638625.jpeg' + PXQ,
    PX + '9713527/pexels-photo-9713527.jpeg' + PXQ,
    PX + '25052866/pexels-photo-25052866.jpeg' + PXQ,
    PX + '7846098/pexels-photo-7846098.png' + PXQ,
    PX + '15862183/pexels-photo-15862183.jpeg' + PXQ
  ],
  jewellery: [
    PX + '29038003/pexels-photo-29038003.jpeg' + PXQ,
    PX + '32934707/pexels-photo-32934707.jpeg' + PXQ,
    PX + '7615245/pexels-photo-7615245.jpeg' + PXQ,
    PX + '7248760/pexels-photo-7248760.jpeg' + PXQ,
    PX + '29385412/pexels-photo-29385412.jpeg' + PXQ,
    PX + '34399039/pexels-photo-34399039.jpeg' + PXQ
  ],
  shoes: [
    PX + '12210270/pexels-photo-12210270.jpeg' + PXQ,
    PX + '33039735/pexels-photo-33039735.jpeg' + PXQ,
    PX + '29954248/pexels-photo-29954248.jpeg' + PXQ,
    PX + '37813631/pexels-photo-37813631.jpeg' + PXQ,
    PX + '292998/pexels-photo-292998.jpeg' + PXQ,
    PX + '15557045/pexels-photo-15557045.jpeg' + PXQ
  ],
  sunglasses: [
    PX + '33927043/pexels-photo-33927043.jpeg' + PXQ,
    PX + '9694176/pexels-photo-9694176.jpeg' + PXQ,
    PX + '33915050/pexels-photo-33915050.jpeg' + PXQ,
    PX + '2590719/pexels-photo-2590719.jpeg' + PXQ,
    PX + '30271002/pexels-photo-30271002.jpeg' + PXQ,
    PX + '11516772/pexels-photo-11516772.jpeg' + PXQ
  ],
  perfumes: [
    PX + '15096784/pexels-photo-15096784.jpeg' + PXQ,
    PX + '7850600/pexels-photo-7850600.jpeg' + PXQ,
    PX + '32630380/pexels-photo-32630380.jpeg' + PXQ,
    PX + '6915111/pexels-photo-6915111.jpeg' + PXQ,
    PX + '16239693/pexels-photo-16239693.jpeg' + PXQ,
    PX + '14402559/pexels-photo-14402559.jpeg' + PXQ
  ],
  gym: [
    PX + '669585/pexels-photo-669585.jpeg' + PXQ,
    PX + '6296103/pexels-photo-6296103.jpeg' + PXQ,
    PX + '669578/pexels-photo-669578.jpeg' + PXQ,
    PX + '6296116/pexels-photo-6296116.jpeg' + PXQ,
    PX + '6296109/pexels-photo-6296109.jpeg' + PXQ,
    PX + '7743320/pexels-photo-7743320.jpeg' + PXQ
  ],
  socks: [
    PX + '9594142/pexels-photo-9594142.jpeg' + PXQ,
    PX + '9594141/pexels-photo-9594141.jpeg' + PXQ,
    PX + '5746084/pexels-photo-5746084.jpeg' + PXQ,
    PX + '9594414/pexels-photo-9594414.jpeg' + PXQ,
    PX + '4300565/pexels-photo-4300565.jpeg' + PXQ,
    PX + '5746051/pexels-photo-5746051.jpeg' + PXQ
  ],
  punjabis: [
    PX + '36981407/pexels-photo-36981407.jpeg' + PXQ,
    PX + '37617132/pexels-photo-37617132.jpeg' + PXQ,
    PX + '10322690/pexels-photo-10322690.jpeg' + PXQ,
    PX + '20431931/pexels-photo-20431931.jpeg' + PXQ,
    PX + '36981532/pexels-photo-36981532.jpeg' + PXQ,
    PX + '36981453/pexels-photo-36981453.jpeg' + PXQ
  ],
  bottles: [
    PX + '9159947/pexels-photo-9159947.jpeg' + PXQ,
    PX + '7815021/pexels-photo-7815021.jpeg' + PXQ,
    PX + '7879955/pexels-photo-7879955.jpeg' + PXQ,
    PX + '7879977/pexels-photo-7879977.jpeg' + PXQ,
    PX + '12115340/pexels-photo-12115340.jpeg' + PXQ,
    PX + '12115334/pexels-photo-12115334.jpeg' + PXQ
  ]
};

/* Extra images used by the homepage / gym page banners (not per product) */
const SITE_IMAGES = {
  hero:      PX + '16199085/pexels-photo-16199085.jpeg' + '?auto=compress&cs=tinysrgb&dpr=2&h=1400&w=2000',
  atelier:   PX + '4452519/pexels-photo-4452519.jpeg' + '?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400',
  craft:     PX + '5963056/pexels-photo-5963056.jpeg' + '?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400',
  gymHero:   PX + '6296116/pexels-photo-6296116.jpeg' + '?auto=compress&cs=tinysrgb&dpr=2&h=1400&w=2000',
  gymKit:    PX + '669578/pexels-photo-669578.jpeg' + '?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400',
  desk:      PX + '5828580/pexels-photo-5828580.jpeg' + '?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400'
};

/* 4. Specification rows per category (shown as a table on product.html) */
const SPECS = {
  belts: [
    ['Material', 'Full-grain cow leather'],
    ['Width', '35 mm standard / 40 mm casual'],
    ['Buckle', 'Solid brass, removable'],
    ['Sizes', '28 – 44 inch (hole-to-hole)'],
    ['Stitching', 'Hand-lockstitch, waxed thread'],
    ['Care', 'Wipe dry, condition twice a year']
  ],
  wallets: [
    ['Leather', 'Vegetable-tanned, 1.2 mm'],
    ['Lining', 'Genuine pigskin'],
    ['Card slots', '6 – 8 RFID-shielded'],
    ['Coin pocket', 'Zippered, gusseted'],
    ['RFID blocking', 'Yes, tested to 13.56 MHz'],
    ['Dimensions', '11 × 9 cm (bi-fold, closed)']
  ],
  watches: [
    ['Movement', 'Japanese automatic / quartz'],
    ['Case', '316L stainless steel, 40 mm'],
    ['Glass', 'Sapphire-coated mineral'],
    ['Strap', 'Leather or steel bracelet'],
    ['Water resistance', '5 ATM (50 m)'],
    ['Warranty', '24 months international']
  ],
  jewellery: [
    ['Metal', 'Brass core, 18k gold plated'],
    ['Plating thickness', '2.5 micron, nickel free'],
    ['Stone', 'AAA cubic zirconia / freshwater pearl'],
    ['Clasp', 'Spring ring / lobster'],
    ['Skin safe', 'Yes, hypoallergenic'],
    ['Care', 'Keep dry, store in pouch']
  ],
  shoes: [
    ['Upper', 'Full-grain leather / suede'],
    ['Sole', 'Rubber with leather welt'],
    ['Lining', 'Calfskin, breathable'],
    ['Closure', 'Lace-up / slip-on'],
    ['Sizes', '38 – 46 (EU)'],
    ['Care', 'Brush, cream, rest 24h']
  ],
  sunglasses: [
    ['Frame', 'Acetate / stainless steel'],
    ['Lens', 'Polarised CR-39'],
    ['UV protection', 'UV400, category 3'],
    ['Width', '140 – 148 mm'],
    ['Included', 'Hard case + microfibre'],
    ['Care', 'Rinse, never paper-wipe']
  ],
  perfumes: [
    ['Concentration', 'Eau de Parfum / Eau de Toilette'],
    ['Volume', '50 ml / 100 ml'],
    ['Top note', 'Bergamot, pink pepper, mint'],
    ['Heart note', 'Rose, iris, cardamom'],
    ['Base note', 'Oud, musk, amber, vetiver'],
    ['Longevity', '8 – 12 hours on skin']
  ],
  socks: [
    ['Material', 'Pima cotton / merino / bamboo'],
    ['Size', '39 – 45 (one size stretch)'],
    ['Gauge', '200 needle, mercerised'],
    ['Pack', '1 pair / 3 pairs'],
    ['Care', 'Machine wash cold, no bleach'],
    ['Made in', 'Knitted in Bangladesh']
  ],
  punjabis: [
    ['Fabric', 'Raw silk / linen / cotton'],
    ['Fit', 'Regular, side-slit hem'],
    ['Closure', 'Button placket, 5 buttons'],
    ['Sizes', 'S – XXL (38 – 46 chest)'],
    ['Care', 'Dry clean first wash'],
    ['Work', 'Hand-finished collar and cuff']
  ],
  bottles: [
    ['Material', '18/8 food-grade stainless steel'],
    ['Capacity', '500 ml – 1.2 L'],
    ['Insulation', 'Double wall, 12h hot / 24h cold'],
    ['Lid', 'Leak-proof, BPA-free'],
    ['Care', 'Hand wash, no microwave'],
    ['Dimensions', '7 × 26 cm']
  ],
  gym: [
    ['Material', 'Neoprene / neoprene + nylon'],
    ['Size', 'S – XXL (unisex)'],
    ['Care', 'Hand wash cold, air dry'],
    ['Weight', 'Lightweight, gym-bag friendly'],
    ['Warranty', '6 months against defects'],
    ['Origin', 'Tested in Dhaka training halls']
  ]
};

/* 5. SEEDS — [ product name, price, short description, gym sub-category? ]
   Add a new row = a new product. The id and images are generated for you. */
const SEEDS = {

  belts: [
    ['Brando Full-Grain Belt', 4200, 'A thick bridle strap with a hand-burnished edge and a solid brass buckle.'],
    ['Meridian Reversible Belt', 3600, 'Black on one side, tan on the other — one belt, two outfits.'],
    ['Oxford Pin Buckle Belt', 3900, 'Slim 35 mm profile cut for tailored trousers and office wear.'],
    ['Aviator Ratchet Belt', 3400, 'Track buckle with 30 click positions, no belt holes at all.'],
    ['Heritage Bridle Belt', 4800, 'Waxed bridle leather that darkens beautifully with every wear.'],
    ['Nocturne Dress Belt', 3200, 'Matte black leather with a low-profile polished frame buckle.'],
    ['Rancher Tooled Belt', 4500, 'Hand-tooled floral pattern on vegetable-tanned shoulder.'],
    ['Executive Slim Belt', 3100, '30 mm tapered strap made for suits and formal trousers.'],
    ['Corsair Casual Belt', 2900, 'Soft nappa leather for denim, weekend and travel days.'],
    ['Milano Leather Belt', 5200, 'Italian-cut edges, stitched keeper and brushed gold buckle.'],
    ['Sterling Formal Belt', 3700, 'Silver-tone buckle with a mirror-finish edge coat.'],
    ['Wanderer Travel Belt', 2800, 'Lightweight, quick-dry and hidden-pocket for the road.'],
    ['Regent Statement Belt', 5600, 'Wide 40 mm strap with an engraved statement buckle.']
  ],

  wallets: [
    ['Ashford Bi-Fold (Cow)', 3200, 'Premium cow leather bi-fold with eight card slots and a hidden note pocket.'],
    ['Harrow Tri-Fold (Cow)', 3800, 'Tri-fold in thick cow hide for coins, notes and six cards.'],
    ['Stallion Card Holder (Horse)', 2600, 'Horse leather card sleeve that patinas fast and stays slim.'],
    ['Kinsman Slim Wallet (Horse)', 3400, 'Four-card horse leather wallet, 8 mm thin, RFID shielded.'],
    ['Belmont Coin Pocket (Cow)', 3600, 'Bi-fold with a zippered coin pocket and a full note sleeve.'],
    ['Ridgeway Long Wallet (Cow)', 4400, 'Long continental wallet with a snap flap and phone-sized pocket.'],
    ['Corbin Money Clip (Horse)', 2400, 'Horse leather money clip card holder for a minimal carry.'],
    ['Fairview Zip Wallet (Cow)', 4100, 'Zip-around cow leather wallet that keeps everything closed.'],
    ['Norwood Minimalist (Horse)', 2900, 'Three-pocket pull-out holder in rugged horse leather.'],
    ['Kingsley RFID Wallet (Cow)', 4600, 'Full RFID shielding, twelve slots, hand-stitched edges.'],
    ['Sutton Card Sleeve (Horse)', 2100, 'Everyday horse leather sleeve, six cards and a thumb notch.'],
    ['Pemberton Travel Wallet (Cow)', 5200, 'Passport, boarding pass and currency — one cow leather folio.'],
    ['Halloway Bifold Classic (Horse)', 3900, 'Classic bifold cut from full-grain horse leather.']
  ],

  watches: [
    ['Chronos Meridian Automatic', 34500, 'Self-winding movement with an open case back and sapphire crystal.'],
    ['Vellora Classic 38mm', 18900, 'A slim dress watch with a sunburst dial and leather strap.'],
    ['Noctis Chronograph', 26500, 'Three-register chronograph in brushed steel with a black dial.'],
    ['Regatta Diver 200M', 29900, 'Ceramic bezel, screw-down crown and 200 m water resistance.'],
    ['Astra Slim Quartz', 14500, '7 mm case that disappears under a shirt cuff.'],
    ['Aviator GMT', 23500, 'Second time zone hand, pilot numerals and a double-lock clasp.'],
    ['Onyx Field Watch', 16900, 'Lume-heavy field dial on a woven nylon strap.'],
    ['Lumen Skeleton', 42000, 'Fully open-worked dial showing the balance wheel in motion.'],
    ['Solstice Mesh Bracelet', 17500, 'Milanese mesh with a butterfly clasp and rose-gold tone.'],
    ['Terra Leather Strap', 13900, 'Warm brown leather, cream dial, everyday automatic-lite feel.'],
    ['Imperial Day-Date', 31000, 'Day window at twelve, date at three, presidential bracelet.'],
    ['Voyage Travel Timer', 21500, '24-hour inner track for travellers who cross time zones.']
  ],

  jewellery: [
    ['Aurea Chain Link Necklace', 8900, 'Bold 18k gold-plated chain link for men, 45 cm.'],
    ['Vera Pearl Drop Earrings', 6500, 'Freshwater pearl drops on a gold-plated hook.'],
    ['Signet Oval Ring', 5400, 'A smooth oval signet you can engrave at our Dhaka counter.'],
    ['Lune Tennis Bracelet', 11500, 'A line of CZ stones in a secure four-claw setting.'],
    ['Halo Stud Earrings', 4200, 'Everyday halo studs, hypoallergenic posts.'],
    ['Marquis Pendant', 7300, 'A marquis-cut stone on a 50 cm cable chain.'],
    ['Bold Cuff Bangle', 9800, 'Open cuff in brushed gold plate, adjustable fit.'],
    ['Ivory Pearl Strand', 12400, 'Graduated pearl strand with a gold-plated clasp.'],
    ['Onyx Bead Bracelet', 5600, 'Matte onyx beads with a stainless steel spacer.'],
    ['Ribbon Bow Brooch', 4800, 'A folded ribbon brooch for hijab, shawl or lapel.'],
    ['Duo Stacking Rings', 3900, 'Two slim bands designed to be worn together.'],
    ['Regal Choker Collar', 13900, 'A rigid collar necklace with a hidden hinge.'],
    ['Twist Hoop Earrings', 4600, 'Twisted 25 mm hoops that catch the light.']
  ],

  shoes: [
    ['Kensington Oxford', 12900, 'Closed-lace oxford in polished full-grain leather.'],
    ['Marlow Loafer', 11500, 'Penny loafer with a hand-stitched apron and leather sole.'],
    ['Atlas Trainer', 9800, 'Minimal leather trainer with a cushioned footbed.'],
    ['Belmont Chelsea Boot', 14500, 'Elastic-side chelsea boot on a stacked heel.'],
    ['Sable Heel Pump', 10900, 'A 65 mm block heel pump in soft black nappa.'],
    ['Derby Suede Lace-Up', 12200, 'Open-lace derby in brushed Italian suede.'],
    ['Nova Slip-On', 7900, 'Breathable knit slip-on for travel and long days.'],
    ['Kingsley Monk Strap', 13800, 'Double monk strap with an antique brass buckle.'],
    ['Riva Sandal', 6900, 'Leather strap sandal with a moulded footbed.'],
    ['Torino Derby', 11900, 'A rounded derby for wide feet and daily wear.'],
    ['Ember Ankle Boot', 13200, 'Chelsea-cut ankle boot with a rubber lug sole.'],
    ['Court Canvas Low', 5900, 'Canvas low-top with a vulcanised rubber edge.'],
    ['Aria Ballet Flat', 8400, 'Foldable ballet flat that fits inside a handbag.']
  ],

  sunglasses: [
    ['Solaris Aviator', 6500, 'Gold wire aviator with polarised green lenses.'],
    ['Noir Wayfarer', 5200, 'Matte black acetate wayfarer, UV400.'],
    ['Riviera Cat-Eye', 5800, 'A lifted cat-eye in tortoiseshell acetate.'],
    ['Eclipse Round', 4900, 'Thin round frames for a softer face line.'],
    ['Monaco Oversized', 6200, 'Oversized square with a gradient smoke lens.'],
    ['Vertex Sport Shield', 7100, 'One-piece shield for running, cycling and gym.'],
    ['Heritage Tortoise', 5400, 'Classic tortoise shell with spring hinges.'],
    ['Lumen Rimless', 6800, 'Feather-light rimless with titanium temples.'],
    ['Dune Square', 5100, 'Sand-tone square frame with a brown gradient.'],
    ['Marina Butterfly', 5600, 'Butterfly shape with a subtle gold inlay.'],
    ['Atlas Browline', 6300, 'Browline frame in acetate and brushed steel.'],
    ['Mirage Mirrored', 5900, 'Mirror-coated blue lens in a gunmetal frame.'],
    ['Solstice Clubmaster', 6100, 'Half-rim clubmaster with a keyhole bridge.']
  ],

  perfumes: [
    ['Oud Royale EDP 100ml', 12500, 'Smoky oud, saffron and amber — an evening signature.'],
    ['Velvet Rose EDP 80ml', 8900, 'Damask rose wrapped in vanilla and white musk.'],
    ['Cuir Blanc EDP 100ml', 11200, 'White leather, iris and birch for a clean dry-down.'],
    ['Nuit Blanche EDP 50ml', 9800, 'Night-blooming jasmine over a soft powdery base.'],
    ['Amber Noir EDT 100ml', 7600, 'Warm amber, tonka and cedar for daily wear.'],
    ["Fleur d'Ivoire EDP 50ml", 9400, 'Ivory florals with a green fig opening.'],
    ['Santal Ridge EDT 100ml', 8200, 'Dry sandalwood with cardamom and vetiver.'],
    ['Bergamote Coast EDT 75ml', 6900, 'Sunlit bergamot, sea salt and neroli.'],
    ['Musk Imperium EDP 100ml', 13500, 'A dense white musk built for cold evenings.'],
    ['Citrus Vetiver EDT 100ml', 7100, 'Sharp citrus over a smoky vetiver root.'],
    ['Rosewood Oath EDP 75ml', 10400, 'Rosewood, pink pepper and cashmere woods.'],
    ['Tabac Divine EDT 90ml', 8700, 'Tobacco leaf, honey and dried fruit.'],
    ['Iris Palladio EDP 100ml', 11800, 'Cool iris root with violet and suede.']
  ],

  socks: [
    ['Oxford Cotton Rib Sock (3-pack)', 1450, 'Mercerised Pima rib in black, navy and charcoal.'],
    ['Merino Crew Sock', 1250, 'Fine-gauge merino that regulates heat all day.'],
    ['Athletic Compression Sock', 1650, 'Graduated compression with a mesh ventilation panel.'],
    ['Silk Dress Sock', 1850, 'Silk-blend dress sock with a hand-linked toe.'],
    ['Bamboo Everyday Sock', 990, 'Naturally antibacterial bamboo, seamless toe.'],
    ['Cashmere Blend Sock', 2400, 'A soft winter sock with a ribbed cuff.'],
    ['Striped Heritage Sock', 1150, 'Court stripes in ivory and oxblood.'],
    ['No-Show Liner Sock', 890, 'Silicone heel grip that stays hidden in sneakers.'],
    ['Thermal Wool Sock', 1750, 'Heavyweight wool for winter training days.'],
    ['Pima Ankle Sock', 1050, 'Low-cut Pima with a cushioned heel and toe.'],
    ['Carbon Sport Sock', 1350, 'Carbon-infused yarn that fights odour.'],
    ['Ivory Wedding Sock', 1550, 'Fine ivory sock with a subtle jacquard stripe.'],
    ['Argyle Merino Sock', 1390, 'Classic argyle knit in merino wool.']
  ],

  punjabis: [
    ['Ivory Silk Panjabi', 8900, 'Raw silk panjabi with a self-textured weave and clean placket.'],
    ['Noir Embroidered Panjabi', 9800, 'Black silk with tone-on-tone embroidery at the collar.'],
    ['Sand Linen Panjabi', 6500, 'Breathable linen for humid Dhaka afternoons.'],
    ['Royal Navy Panjabi', 7200, 'Deep navy cotton-silk with a subtle sheen.'],
    ['Ecru Cotton Panjabi', 5400, 'Everyday premium cotton with a soft hand feel.'],
    ['Maroon Festive Panjabi', 8400, 'Festive maroon with gold-thread placket work.'],
    ['Slate Textured Panjabi', 6900, 'Textured weave in cool slate grey.'],
    ['Gold Brocade Panjabi', 12500, 'Wedding-weight brocade with a woven gold pattern.'],
    ['Olive Casual Panjabi', 5900, 'Relaxed olive cotton for casual Fridays.'],
    ['Charcoal Formal Panjabi', 7600, 'Sharp charcoal with a structured collar.'],
    ['White Chikankari Panjabi', 11200, 'Hand chikankari work on pure cotton.'],
    ['Taupe Mandarin Panjabi', 6300, 'Mandarin collar, hidden placket, easy fit.'],
    ['Midnight Silk Panjabi', 10400, 'Midnight blue silk with a satin-finish cuff.']
  ],

  bottles: [
    ['Aurum Insulated Bottle 750ml', 3200, 'Double-wall steel that holds heat for 12 hours.'],
    ['Summit Steel Bottle 1L', 2800, 'A wide-mouth one-litre bottle for long days out.'],
    ['Vellora Glass Bottle 600ml', 2100, 'Borosilicate glass with a silicone sleeve.'],
    ['Trekker Sports Bottle 750ml', 1900, 'One-hand flip lid with a carry loop.'],
    ['Marble Edition Bottle 500ml', 3600, 'Stone-finish coating, slim enough for a bag side pocket.'],
    ['Copper Pure Bottle 900ml', 2600, 'Hammered copper with a leak-proof steel cap.'],
    ['Urban Slim Bottle 550ml', 1750, 'Slim profile that fits a car cup holder.'],
    ['Alpine Thermos 1.2L', 3900, 'Family-size vacuum flask with two cups.'],
    ['Pulse Shaker Bottle 700ml', 1450, 'Mixing grid, measurement marks, leak-proof lid.'],
    ['Rose Gold Bottle 500ml', 2900, 'Rose-gold electroplate with a soft-touch base.'],
    ['Foldable Travel Bottle', 1600, 'Collapsible food-grade silicone for light travel.'],
    ['Vacuum Flask Mug 450ml', 2200, 'Desk mug that keeps coffee hot for six hours.'],
    ['Glass Infuser Bottle 750ml', 2450, 'Removable infuser for fruit and tea.']
  ],

  gym: [
    ['Pro Lifting Gloves', 2400, 'Padded palm, wrist wrap and breathable back — the everyday lifting glove.', 'Gloves'],
    ['Thermal Compression Inner', 2900, 'Sweat-wicking thermal inner top and bottom for cold-morning sessions.', 'Inner Wear'],
    ['Powerlifting Belt 4in', 3800, 'Double-prong leather belt for heavy squats and deadlifts.', 'Support'],
    ['Wrist Wraps (Pair)', 1450, 'Stiff cotton-nylon wraps with a thumb loop for pressing days.', 'Support'],
    ['Knee Support Sleeves', 2200, '7 mm neoprene sleeves that keep joints warm under the bar.', 'Support'],
    ['Speed Skipping Rope', 1200, 'Ball-bearing rope with an adjustable steel cable.', 'Equipment'],
    ['Resistance Band Set (5)', 1900, 'Five loop bands from light to extra-heavy, with a carry bag.', 'Equipment'],
    ['Gym Duffel Bag 40L', 4200, 'Shoe compartment, wet pocket and a padded shoulder strap.', 'Bags'],
    ['Shaker Bottle 700ml', 1250, 'Leak-proof shaker with a mixing grid and measurement marks.', 'Hydration'],
    ['Lifting Straps (Pair)', 1100, 'Cotton straps with a neoprene wrist pad for pull day.', 'Equipment'],
    ['Push-Up Bars', 1650, 'Wide-grip handles that protect the wrists on floor work.', 'Equipment'],
    ['Foam Roller 90cm', 2600, 'High-density grid roller for back, quads and calves.', 'Recovery'],
    ['Ab Roller Wheel', 1850, 'Wide wheel with a silent bearing and cushioned grips.', 'Equipment'],
    ['Ankle Weights Pair 5kg', 2300, 'Adjustable sand-filled weights with a Velcro cuff.', 'Equipment'],
    ['Thermal Legging Unisex', 3400, 'Brushed thermal legging that moves with you.', 'Inner Wear']
  ]
};

/* =========================================================================
   6. BUILD — turns the seed rows above into the final `products` array.
   Each product gets: id, images[6], specs, rating, tag.
   ========================================================================= */

/* Product code + a couple of rows that change per product */
function buildSpecs(categoryId, index, name) {
  const rows = (SPECS[categoryId] || []).slice(); // copy so we never edit SPECS
  const code = 'VL-' + categoryId.slice(0, 3).toUpperCase() + '-' + String(index + 1).padStart(3, '0');
  rows.push(['Product code', code]);
  rows.push(['In the box', name + ', care card, dust pouch']);
  return rows;
}

const products = [];

CATEGORIES.forEach(function (cat) {
  const pool = IMAGE_POOL[cat.id] || [];

  SEEDS[cat.id].forEach(function (row, i) {
    const name = row[0];
    const price = row[1];
    const description = row[2];
    const sub = row[3] || '';

    // 6 photos per product: rotate through the category pool so every
    // product has its own set of plates (swap for your own images later)
    const images = [];
    for (let k = 0; k < 6; k++) {
      images.push(pool[(i + k) % pool.length]);
    }

    products.push({
      id: cat.id + '-' + String(i + 1).padStart(2, '0'), // e.g. "wallets-04"
      name: name,
      category: cat.id,
      categoryName: cat.name,
      sub: sub,
      price: price,
      description: description,
      images: images,
      specs: buildSpecs(cat.id, i, name),
      // deterministic demo values so the demo data never changes between reloads
      rating: Math.min(4.9, 4.3 + ((i * 7) % 6) / 10),
      reviews: 12 + ((i * 13) % 187),
      tag: i % 7 === 0 ? 'Bestseller' : (i % 9 === 0 ? 'New' : ''),
      featured: i % 4 === 0
    });
  });
});

/* --- Small helpers used by every page (kept here so all files share them) --- */

/* Format a number as a price: formatPrice(4200) -> "৳ 4,200" */
function formatPrice(value) {
  return CURRENCY + ' ' + Number(value).toLocaleString('en-US');
}

/* Find one product by the ?id= parameter */
function findProduct(id) {
  return products.find(function (p) { return p.id === id; });
}

/* Find a category object by id */
function findCategory(id) {
  return CATEGORIES.find(function (c) { return c.id === id; });
}

/* =========================================================================
   7. ADMIN OVERRIDES (admin.html)
   -------------------------------------------------------------------------
   The admin panel edits the catalogue without touching this file: it saves
   its changes to localStorage under "vellora_admin_data" and this block
   merges them into `products` on every page load, so the storefront always
   shows the admin's latest prices, names, new products and deletions.

   Shape of the stored data:
     {
       overrides: { "belts-01": { name, price, description, tag, featured } },
       custom:    [ full product objects added in the admin ],
       deleted:   [ "wallets-03", ... ]   // seed products hidden by admin
     }
   ========================================================================= */
(function applyAdminData() {
  let data;
  try {
    data = JSON.parse(localStorage.getItem('vellora_admin_data'));
  } catch (e) { return; }
  if (!data) return;

  const byId = {};
  products.forEach(function (p) { byId[p.id] = p; });

  // field edits on seed products
  Object.keys(data.overrides || {}).forEach(function (id) {
    const p = byId[id];
    const o = data.overrides[id] || {};
    if (!p) return;
    ['name', 'price', 'description', 'tag'].forEach(function (k) {
      if (o[k] !== undefined) p[k] = o[k];
    });
    if (o.featured !== undefined) p.featured = !!o.featured;
  });

  // products added in the admin panel
  (data.custom || []).forEach(function (p) {
    if (p && p.id && !byId[p.id]) products.push(p);
  });

  // seed products deleted in the admin panel
  if (Array.isArray(data.deleted) && data.deleted.length) {
    for (let i = products.length - 1; i >= 0; i--) {
      if (data.deleted.indexOf(products[i].id) > -1) products.splice(i, 1);
    }
  }
})();
