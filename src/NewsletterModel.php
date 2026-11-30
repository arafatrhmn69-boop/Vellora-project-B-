<?php

require_once __DIR__ . '/Database.php';

class NewsletterModel {
    private PDO $db;

    public function __construct(?PDO $db = null) {
        $this->db = $db ?? Database::getConnection();
    }

    public function subscribe(string $email): bool {
        $email = strtolower(trim($email));
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new InvalidArgumentException("Invalid email format");
        }

        $stmt = $this->db->prepare("INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (:email)");
        return $stmt->execute([':email' => $email]);
    }

    public function getAll(): array {
        $stmt = $this->db->query("SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC");
        return $stmt->fetchAll();
    }
}
