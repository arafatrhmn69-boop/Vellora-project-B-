<?php

require_once __DIR__ . '/Database.php';

class OrderModel {
    private PDO $db;

    public function __construct(?PDO $db = null) {
        $this->db = $db ?? Database::getConnection();
    }

    public function getAll(): array {
        $stmt = $this->db->query("SELECT * FROM orders ORDER BY created_at DESC");
        $orders = $stmt->fetchAll();
        return array_map([$this, 'attachItems'], $orders);
    }

    public function getById(string $id): ?array {
        $stmt = $this->db->prepare("SELECT * FROM orders WHERE id = :id");
        $stmt->execute([':id' => $id]);
        $row = $stmt->fetch();
        return $row ? $this->attachItems($row) : null;
    }

    public function create(array $data): string {
        $id = !empty($data['id']) ? trim($data['id']) : 'VLR-' . strtoupper(substr(base_convert((string)microtime(true) * 1000, 10, 36), -6));

        $name = trim($data['customer_name'] ?? ($data['name'] ?? ''));
        $phone = trim($data['phone'] ?? '');
        $email = trim($data['email'] ?? '');
        $address = trim($data['address'] ?? '');
        $city = trim($data['city'] ?? 'Dhaka');
        $note = trim($data['note'] ?? '');
        $payment = trim($data['payment_method'] ?? ($data['payment'] ?? 'Cash on delivery'));

        $subtotal = (float)($data['subtotal'] ?? 0);
        $shipping = (float)($data['shipping'] ?? 0);
        $total = (float)($data['total'] ?? ($subtotal + $shipping));
        $itemCount = (int)($data['item_count'] ?? ($data['itemsCount'] ?? 0));
        $status = trim($data['status'] ?? 'new');

        $this->db->beginTransaction();
        try {
            $stmt = $this->db->prepare("
                INSERT INTO orders (
                    id, customer_name, phone, email, address, city, note,
                    payment_method, subtotal, shipping, total, item_count, status
                ) VALUES (
                    :id, :name, :phone, :email, :address, :city, :note,
                    :payment, :subtotal, :shipping, :total, :item_count, :status
                )
            ");
            $stmt->execute([
                ':id' => $id,
                ':name' => $name,
                ':phone' => $phone,
                ':email' => $email,
                ':address' => $address,
                ':city' => $city,
                ':note' => $note,
                ':payment' => $payment,
                ':subtotal' => $subtotal,
                ':shipping' => $shipping,
                ':total' => $total,
                ':item_count' => $itemCount,
                ':status' => $status
            ]);

            if (!empty($data['items']) && is_array($data['items'])) {
                $itemStmt = $this->db->prepare("
                    INSERT INTO order_items (
                        order_id, product_id, product_name, price, qty, subtotal
                    ) VALUES (
                        :order_id, :product_id, :product_name, :price, :qty, :subtotal
                    )
                ");

                foreach ($data['items'] as $item) {
                    $itemStmt->execute([
                        ':order_id' => $id,
                        ':product_id' => $item['id'] ?? ($item['product_id'] ?? ''),
                        ':product_name' => $item['name'] ?? ($item['product_name'] ?? 'Item'),
                        ':price' => (float)($item['price'] ?? 0),
                        ':qty' => (int)($item['qty'] ?? 1),
                        ':subtotal' => (float)(($item['price'] ?? 0) * ($item['qty'] ?? 1))
                    ]);
                }
            }

            $this->db->commit();
            return $id;
        } catch (Exception $e) {
            $this->db->rollBack();
            throw $e;
        }
    }

    public function updateStatus(string $id, string $status): bool {
        $stmt = $this->db->prepare("UPDATE orders SET status = :status WHERE id = :id");
        return $stmt->execute([':status' => $status, ':id' => $id]);
    }

    public function clearAll(): void {
        $this->db->exec("DELETE FROM order_items; DELETE FROM orders;");
    }

    private function attachItems(array $order): array {
        $stmt = $this->db->prepare("SELECT * FROM order_items WHERE order_id = :order_id");
        $stmt->execute([':order_id' => $order['id']]);
        $order['items'] = $stmt->fetchAll();
        return $order;
    }
}
