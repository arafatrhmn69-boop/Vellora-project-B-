<?php

require_once __DIR__ . '/Database.php';
require_once __DIR__ . '/CategoryModel.php';
require_once __DIR__ . '/ProductModel.php';
require_once __DIR__ . '/OrderModel.php';
require_once __DIR__ . '/NewsletterModel.php';
require_once __DIR__ . '/SettingsModel.php';
require_once __DIR__ . '/SeedData.php';

class AppController {
    private CategoryModel $categories;
    private ProductModel $products;
    private OrderModel $orders;
    private NewsletterModel $newsletter;
    private SettingsModel $settings;

    public function __construct() {
        Database::getConnection();
        SeedData::run();

        $this->categories = new CategoryModel();
        $this->products = new ProductModel();
        $this->orders = new OrderModel();
        $this->newsletter = new NewsletterModel();
        $this->settings = new SettingsModel();
    }

    public function handleApiRequest(string $action, string $method, array $params, array $body): array {
        switch ($action) {
            case 'products':
                if ($method === 'GET') {
                    if (!empty($params['id'])) {
                        $p = $this->products->getById($params['id']);
                        return $p ? ['ok' => true, 'product' => $p] : ['ok' => false, 'error' => 'Product not found'];
                    }
                    if (!empty($params['category'])) {
                        return ['ok' => true, 'products' => $this->products->getByCategory($params['category'])];
                    }
                    return ['ok' => true, 'products' => $this->products->getAll(!empty($params['all']))];
                }
                if ($method === 'POST') {
                    $id = $this->products->save($body);
                    return ['ok' => true, 'id' => $id, 'product' => $this->products->getById($id, true)];
                }
                if ($method === 'DELETE') {
                    $id = $params['id'] ?? ($body['id'] ?? '');
                    if (!$id) return ['ok' => false, 'error' => 'Missing ID'];
                    $ok = $this->products->delete($id);
                    return ['ok' => $ok];
                }
                break;

            case 'products/restore':
                if ($method === 'POST') {
                    $this->products->restoreAll();
                    return ['ok' => true];
                }
                break;

            case 'categories':
                if ($method === 'GET') {
                    return ['ok' => true, 'categories' => $this->categories->getAll()];
                }
                break;

            case 'orders':
                if ($method === 'GET') {
                    if (!empty($params['id'])) {
                        $ord = $this->orders->getById($params['id']);
                        return $ord ? ['ok' => true, 'order' => $ord] : ['ok' => false, 'error' => 'Order not found'];
                    }
                    return ['ok' => true, 'orders' => $this->orders->getAll()];
                }
                if ($method === 'POST') {
                    $id = $this->orders->create($body);
                    return ['ok' => true, 'id' => $id];
                }
                if ($method === 'DELETE') {
                    $this->orders->clearAll();
                    return ['ok' => true];
                }
                break;

            case 'orders/status':
                if ($method === 'POST') {
                    $id = $body['id'] ?? '';
                    $status = $body['status'] ?? '';
                    if (!$id || !$status) return ['ok' => false, 'error' => 'Missing id or status'];
                    $ok = $this->orders->updateStatus($id, $status);
                    return ['ok' => $ok];
                }
                break;

            case 'orders/seed':
                if ($method === 'POST') {
                    SeedData::seedDemoOrders(Database::getConnection());
                    return ['ok' => true, 'orders' => $this->orders->getAll()];
                }
                break;

            case 'newsletter':
                if ($method === 'POST') {
                    $email = $body['email'] ?? '';
                    try {
                        $this->newsletter->subscribe($email);
                        return ['ok' => true, 'message' => 'Thank you for subscribing to Vellora dispatch.'];
                    } catch (Exception $e) {
                        return ['ok' => false, 'error' => $e->getMessage()];
                    }
                }
                break;

            case 'settings':
                if ($method === 'GET') {
                    return ['ok' => true, 'settings' => $this->settings->getAll()];
                }
                if ($method === 'POST') {
                    foreach ($body as $k => $v) {
                        $this->settings->set((string)$k, (string)$v);
                    }
                    return ['ok' => true];
                }
                break;

            case 'reset':
                if ($method === 'POST') {
                    SeedData::run(true);
                    return ['ok' => true];
                }
                break;

            default:
                return ['ok' => false, 'error' => 'Unknown endpoint: ' . $action];
        }

        return ['ok' => false, 'error' => 'Method not allowed'];
    }

    public function getCategories(): array {
        return $this->categories->getAll();
    }

    public function getProducts(): array {
        return $this->products->getAll();
    }
}
