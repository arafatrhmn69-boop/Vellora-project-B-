<?php

require_once __DIR__ . '/Database.php';

class ProductModel {
    private PDO $db;

    public function __construct(?PDO $db = null) {
        $this->db = $db ?? Database::getConnection();
    }

    public function getAll(bool $includeDeleted = false): array {
        $sql = "SELECT * FROM products";
        if (!$includeDeleted) {
            $sql .= " WHERE is_deleted = 0";
        }
        $sql .= " ORDER BY created_at ASC, id ASC";

        $stmt = $this->db->query($sql);
        $rows = $stmt->fetchAll();
        return array_map([$this, 'formatProduct'], $rows);
    }

    public function getById(string $id, bool $includeDeleted = false): ?array {
        $sql = "SELECT * FROM products WHERE id = :id";
        if (!$includeDeleted) {
            $sql .= " AND is_deleted = 0";
        }
        $stmt = $this->db->prepare($sql);
        $stmt->execute([':id' => $id]);
        $row = $stmt->fetch();
        return $row ? $this->formatProduct($row) : null;
    }

    public function getByCategory(string $catId): array {
        $stmt = $this->db->prepare("
            SELECT * FROM products
            WHERE category_id = :cat AND is_deleted = 0
            ORDER BY created_at ASC, id ASC
        ");
        $stmt->execute([':cat' => $catId]);
        return array_map([$this, 'formatProduct'], $stmt->fetchAll());
    }

    public function getFeatured(int $limit = 6): array {
        $stmt = $this->db->prepare("
            SELECT * FROM products
            WHERE featured = 1 AND is_deleted = 0
            ORDER BY created_at ASC, id ASC
            LIMIT :lim
        ");
        $stmt->bindValue(':lim', $limit, PDO::PARAM_INT);
        $stmt->execute();
        return array_map([$this, 'formatProduct'], $stmt->fetchAll());
    }

    public function save(array $data): string {
        $id = !empty($data['id']) ? trim($data['id']) : 'vlr-' . time() . '-' . mt_rand(100, 999);
        $exists = $this->getById($id, true);

        $name = trim($data['name'] ?? 'Untitled Product');
        $categoryId = trim($data['category'] ?? ($data['category_id'] ?? 'belts'));
        $categoryName = trim($data['categoryName'] ?? ($data['category_name'] ?? ''));
        if (empty($categoryName)) {
            $catStmt = $this->db->prepare("SELECT name FROM categories WHERE id = :id");
            $catStmt->execute([':id' => $categoryId]);
            $categoryName = $catStmt->fetchColumn() ?: ucfirst($categoryId);
        }

        $sub = trim($data['sub'] ?? '');
        $price = (float)($data['price'] ?? 0);
        $description = trim($data['description'] ?? '');
        $rating = (float)($data['rating'] ?? 4.5);
        $reviews = (int)($data['reviews'] ?? 0);
        $tag = trim($data['tag'] ?? '');
        $featured = !empty($data['featured']) ? 1 : 0;
        
        $images = $data['images'] ?? [];
        if (is_string($images)) {
            $decoded = json_decode($images, true);
            $images = is_array($decoded) ? $decoded : [$images];
        }
        if (empty($images)) {
            $images = ['https://images.pexels.com/photos/9807759/pexels-photo-9807759.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'];
        }

        $specs = $data['specs'] ?? [];
        if (is_string($specs)) {
            $decoded = json_decode($specs, true);
            $specs = is_array($decoded) ? $decoded : [];
        }

        if ($exists) {
            $stmt = $this->db->prepare("
                UPDATE products SET
                    name = :name,
                    category_id = :category_id,
                    category_name = :category_name,
                    sub = :sub,
                    price = :price,
                    description = :description,
                    rating = :rating,
                    reviews = :reviews,
                    tag = :tag,
                    featured = :featured,
                    images = :images,
                    specs = :specs,
                    is_deleted = 0
                WHERE id = :id
            ");
            $stmt->execute([
                ':name' => $name,
                ':category_id' => $categoryId,
                ':category_name' => $categoryName,
                ':sub' => $sub,
                ':price' => $price,
                ':description' => $description,
                ':rating' => $rating,
                ':reviews' => $reviews,
                ':tag' => $tag,
                ':featured' => $featured,
                ':images' => json_encode(array_values($images)),
                ':specs' => json_encode($specs),
                ':id' => $id
            ]);
        } else {
            $stmt = $this->db->prepare("
                INSERT INTO products (
                    id, name, category_id, category_name, sub, price, description,
                    rating, reviews, tag, featured, images, specs, is_custom, is_deleted
                ) VALUES (
                    :id, :name, :category_id, :category_name, :sub, :price, :description,
                    :rating, :reviews, :tag, :featured, :images, :specs, 1, 0
                )
            ");
            $stmt->execute([
                ':id' => $id,
                ':name' => $name,
                ':category_id' => $categoryId,
                ':category_name' => $categoryName,
                ':sub' => $sub,
                ':price' => $price,
                ':description' => $description,
                ':rating' => $rating,
                ':reviews' => $reviews,
                ':tag' => $tag,
                ':featured' => $featured,
                ':images' => json_encode(array_values($images)),
                ':specs' => json_encode($specs)
            ]);
        }

        return $id;
    }

    public function delete(string $id): bool {
        // Mark as deleted or delete if custom
        $prod = $this->getById($id, true);
        if (!$prod) return false;

        $stmt = $this->db->prepare("UPDATE products SET is_deleted = 1 WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }

    public function restoreAll(): void {
        $stmt = $this->db->prepare("UPDATE products SET is_deleted = 0 WHERE is_deleted = 1");
        $stmt->execute();
    }

    private function formatProduct(array $row): array {
        return [
            'id' => $row['id'],
            'name' => $row['name'],
            'category' => $row['category_id'],
            'categoryName' => $row['category_name'],
            'sub' => $row['sub'] ?? '',
            'price' => (float)$row['price'],
            'description' => $row['description'],
            'rating' => (float)($row['rating'] ?? 4.5),
            'reviews' => (int)($row['reviews'] ?? 0),
            'tag' => $row['tag'] ?? '',
            'featured' => (bool)$row['featured'],
            'images' => json_decode($row['images'] ?? '[]', true) ?: [],
            'specs' => json_decode($row['specs'] ?? '[]', true) ?: [],
            'isCustom' => !empty($row['is_custom']),
            'isDeleted' => !empty($row['is_deleted'])
        ];
    }
}
