<?php
$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));

if ($uri !== '/' && file_exists(__DIR__ . $uri)) {
    return false; // serve requested resource as-is
}

if ($uri === '/') {
    require __DIR__ . '/index.php';
    return true;
}

// Fallback to 404
return false;
