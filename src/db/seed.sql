-- Seed admin user
-- Password: admin123 (change in production!)
-- Hash generated with PBKDF2-SHA256, 100k iterations
-- You should regenerate this hash via the app's /api/auth/setup endpoint on first run
INSERT OR IGNORE INTO users (username, password_hash, salt, display_name, role)
VALUES ('admin', 'PLACEHOLDER_HASH', 'PLACEHOLDER_SALT', 'Administrateur', 'admin');
