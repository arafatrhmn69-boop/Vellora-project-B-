<?php

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/src/AppController.php';

try {
    $controller = new AppController();

    // Determine action from query param e.g. /api.php?action=products
    // or from PATH_INFO
    $action = $_GET['action'] ?? '';
    if (empty($action) && !empty($_SERVER['PATH_INFO'])) {
        $action = trim($_SERVER['PATH_INFO'], '/');
    }

    $method = $_SERVER['REQUEST_METHOD'];
    $rawInput = file_get_contents('php://input');
    $body = json_decode($rawInput, true);
    if (!is_array($body)) {
        $body = $_POST;
    }

    $response = $controller->handleApiRequest($action, $method, $_GET, $body);
    if (!empty($response['ok']) === false && isset($response['error']) && $response['error'] === 'Method not allowed') {
        http_response_code(405);
    } elseif (!empty($response['ok']) === false && isset($response['error']) && (str_contains($response['error'], 'not found'))) {
        http_response_code(404);
    }

    echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => $e->getMessage()
    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
}
