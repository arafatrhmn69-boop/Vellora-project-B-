<?php

require_once __DIR__ . '/Database.php';

class SeedData {
    public static function run(bool $force = false): void {
        $db = Database::getConnection();

        // Check if categories or products exist
        $stmt = $db->query("SELECT COUNT(*) as cnt FROM categories");
        $catCount = (int)$stmt->fetch()['cnt'];

        if ($catCount > 0 && !$force) {
            return;
        }

        if ($force) {
            $db->exec("DELETE FROM order_items; DELETE FROM orders; DELETE FROM products; DELETE FROM categories;");
        }

        $jsonFile = '/tmp/extracted_seeds.json';
        if (!file_exists($jsonFile)) {
            throw new Exception("Seed JSON file not found at " . $jsonFile);
        }

        $data = json_decode(file_get_contents($jsonFile), true);
        if (!$data || !isset($data['categories']) || !isset($data['products'])) {
            throw new Exception("Invalid seed data JSON format");
        }

        // Insert categories
        $catStmt = $db->prepare("
            INSERT OR REPLACE INTO categories (id, no, name, blurb)
            VALUES (:id, :no, :name, :blurb)
        ");

        foreach ($data['categories'] as $cat) {
            $catStmt->execute([
                ':id' => $cat['id'],
                ':no' => $cat['no'],
                ':name' => $cat['name'],
                ':blurb' => $cat['blurb']
            ]);
        }

        // Insert products
        $prodStmt = $db->prepare("
            INSERT OR REPLACE INTO products (
                id, name, category_id, category_name, sub, price, description,
                rating, reviews, tag, featured, images, specs, is_custom, is_deleted
            ) VALUES (
                :id, :name, :category_id, :category_name, :sub, :price, :description,
                :rating, :reviews, :tag, :featured, :images, :specs, 0, 0
            )
        ");

        foreach ($data['products'] as $p) {
            $prodStmt->execute([
                ':id' => $p['id'],
                ':name' => $p['name'],
                ':category_id' => $p['category'],
                ':category_name' => $p['categoryName'],
                ':sub' => $p['sub'] ?? '',
                ':price' => $p['price'],
                ':description' => $p['description'],
                ':rating' => $p['rating'] ?? 4.5,
                ':reviews' => $p['reviews'] ?? 0,
                ':tag' => $p['tag'] ?? '',
                ':featured' => !empty($p['featured']) ? 1 : 0,
                ':images' => json_encode($p['images']),
                ':specs' => json_encode($p['specs'] ?? [])
            ]);
        }

        // Insert default initial demo orders
        self::seedDemoOrders($db);
    }

    public static function seedDemoOrders(PDO $db): void {
        $check = $db->query("SELECT COUNT(*) as cnt FROM orders");
        if ((int)$check->fetch()['cnt'] > 0) {
            return;
        }

        $demoOrders = [
            [
                'id' => 'VLR-DEMO-01',
                'customer_name' => 'Tariq Al-Mansoor',
                'phone' => '+880 1711 000111',
                'email' => 'tariq@example.com',
                'address' => 'Road 11, Banani',
                'city' => 'Dhaka',
                'note' => 'Call before delivery',
                'payment_method' => 'bKash / Nagad',
                'subtotal' => 14600,
                'shipping' => 100,
                'total' => 14700,
                'item_count' => 2,
                'status' => 'confirmed',
                'items' => [
                    ['product_id' => 'belts-01', 'product_name' => 'Brando Full-Grain Belt', 'price' => 4200, 'qty' => 1, 'subtotal' => 4200],
                    ['product_id' => 'watches-01', 'product_name' => 'Chronograph Noir 41mm', 'price' => 10400, 'qty' => 1, 'subtotal' => 10400]
                ]
            ],
            [
                'id' => 'VLR-DEMO-02',
                'customer_name' => 'Ayesha Siddiqua',
                'phone' => '+880 1819 222333',
                'email' => 'ayesha@example.com',
                'address' => 'House 42, Sector 4, Uttara',
                'city' => 'Dhaka',
                'note' => 'Leave with security guard if unavailable',
                'payment_method' => 'Cash on delivery',
                'subtotal' => 5200,
                'shipping' => 100,
                'total' => 5300,
                'item_count' => 1,
                'status' => 'dispatched',
                'items' => [
                    ['product_id' => 'perfumes-01', 'product_name' => 'Oud Noir EDP 100ml', 'price' => 5200, 'qty' => 1, 'subtotal' => 5200]
                ]
            ],
            [
                'id' => 'VLR-DEMO-03',
                'customer_name' => 'Rafiqul Islam',
                'phone' => '+880 1912 444555',
                'email' => 'rafiq@example.com',
                'address' => 'GEC Circle, Nasirabad',
                'city' => 'Chattogram',
                'note' => '',
                'payment_method' => 'Credit / Debit Card',
                'subtotal' => 7800,
                'shipping' => 160,
                'total' => 7960,
                'item_count' => 2,
                'status' => 'new',
                'items' => [
                    ['product_id' => 'wallets-01', 'product_name' => 'Horween Bifold Slim', 'price' => 3600, 'qty' => 1, 'subtotal' => 3600],
                    ['product_id' => 'belts-01', 'product_name' => 'Brando Full-Grain Belt', 'price' => 4200, 'qty' => 1, 'subtotal' => 4200]
                ]
            ]
        ];

        $ordStmt = $db->prepare("
            INSERT INTO orders (
                id, customer_name, phone, email, address, city, note,
                payment_method, subtotal, shipping, total, item_count, status
            ) VALUES (
                :id, :customer_name, :phone, :email, :address, :city, :note,
                :payment_method, :subtotal, :shipping, :total, :item_count, :status
            )
        ");

        $itemStmt = $db->prepare("
            INSERT INTO order_items (
                order_id, product_id, product_name, price, qty, subtotal
            ) VALUES (
                :order_id, :product_id, :product_name, :price, :qty, :subtotal
            )
        ");

        foreach ($demoOrders as $ord) {
            $items = $ord['items'];
            unset($ord['items']);
            $ordStmt->execute($ord);

            foreach ($items as $item) {
                $itemStmt->execute([
                    ':order_id' => $ord['id'],
                    ':product_id' => $item['product_id'],
                    ':product_name' => $item['product_name'],
                    ':price' => $item['price'],
                    ':qty' => $item['qty'],
                    ':subtotal' => $item['subtotal']
                ]);
            }
        }
    }
}
