<?php

require_once __DIR__ . '/Database.php';

class SettingsModel {
    private PDO $db;

    public function __construct(?PDO $db = null) {
        $this->db = $db ?? Database::getConnection();
    }

    public function get(string $key, ?string $default = null): ?string {
        $stmt = $this->db->prepare("SELECT value FROM settings WHERE key = :key");
        $stmt->execute([':key' => $key]);
        $val = $stmt->fetchColumn();
        return $val !== false ? $val : $default;
    }

    public function set(string $key, string $value): bool {
        $stmt = $this->db->prepare("
            INSERT INTO settings (key, value) VALUES (:key, :value)
            ON CONFLICT(key) DO UPDATE SET value = excluded.value
        ");
        return $stmt->execute([':key' => $key, ':value' => $value]);
    }

    public function getAll(): array {
        $stmt = $this->db->query("SELECT key, value FROM settings");
        return $stmt->fetchAll(PDO::FETCH_KEY_PAIR);
    }
}
