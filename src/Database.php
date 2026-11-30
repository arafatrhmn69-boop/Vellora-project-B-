<?php

class Database {
    private static ?PDO $instance = null;
    private static string $dbPath = __DIR__ . '/../database/vellora.sqlite';

    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $dir = dirname(self::$dbPath);
            if (!is_dir($dir)) {
                mkdir($dir, 0777, true);
            }

            $firstInit = !file_exists(self::$dbPath);
            self::$instance = new PDO('sqlite:' . self::$dbPath);
            self::$instance->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            self::$instance->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
            self::$instance->exec('PRAGMA foreign_keys = ON;');

            if ($firstInit) {
                self::initSchema(self::$instance);
            }
        }
        return self::$instance;
    }

    public static function getDbPath(): string {
        return self::$dbPath;
    }

    public static function initSchema(PDO $db): void {
        $db->exec("
            CREATE TABLE IF NOT EXISTS categories (
                id TEXT PRIMARY KEY,
                no TEXT NOT NULL,
                name TEXT NOT NULL,
                blurb TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS products (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                category_id TEXT NOT NULL,
                category_name TEXT NOT NULL,
                sub TEXT DEFAULT '',
                price REAL NOT NULL,
                description TEXT NOT NULL,
                rating REAL DEFAULT 4.5,
                reviews INTEGER DEFAULT 0,
                tag TEXT DEFAULT '',
                featured INTEGER DEFAULT 0,
                images TEXT NOT NULL,
                specs TEXT NOT NULL,
                is_custom INTEGER DEFAULT 0,
                is_deleted INTEGER DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (category_id) REFERENCES categories(id)
            );

            CREATE TABLE IF NOT EXISTS orders (
                id TEXT PRIMARY KEY,
                customer_name TEXT NOT NULL,
                phone TEXT NOT NULL,
                email TEXT DEFAULT '',
                address TEXT NOT NULL,
                city TEXT NOT NULL,
                note TEXT DEFAULT '',
                payment_method TEXT NOT NULL,
                subtotal REAL NOT NULL,
                shipping REAL NOT NULL,
                total REAL NOT NULL,
                item_count INTEGER NOT NULL,
                status TEXT NOT NULL DEFAULT 'new',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS order_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_id TEXT NOT NULL,
                product_id TEXT NOT NULL,
                product_name TEXT NOT NULL,
                price REAL NOT NULL,
                qty INTEGER NOT NULL,
                subtotal REAL NOT NULL,
                FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS newsletter_subscribers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS settings (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL
            );
        ");
    }
}
