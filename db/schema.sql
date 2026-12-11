-- Skema database portofolio. Dijalankan SAAT BUILD IMAGE (lihat docker/init-db.sh),
-- sehingga database dan tabelnya sudah ada begitu container pertama kali menyala.
CREATE DATABASE IF NOT EXISTS portfolio
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portfolio;

CREATE TABLE IF NOT EXISTS contacts (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(254) NOT NULL,
  message    TEXT         NOT NULL,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_contacts_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- User aplikasi dengan hak minimum (hanya baca/tulis data, tanpa DDL).
CREATE USER IF NOT EXISTS 'portfolio'@'localhost' IDENTIFIED BY 'portfolio_pass';
GRANT SELECT, INSERT ON portfolio.* TO 'portfolio'@'localhost';
FLUSH PRIVILEGES;
