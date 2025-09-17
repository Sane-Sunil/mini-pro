<?php
require_once 'config.php';

$conn = new mysqli($db_host, $db_user, $db_pass, $db_name);
if ($conn->connect_error) {
    die('Database connection failed: ' . $conn->connect_error);
}

// Function to create tables if they don't exist
function createTablesIfNotExist($conn) {
    // Create users table if it doesn't exist
    $sql = "CREATE TABLE IF NOT EXISTS `users` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `username` VARCHAR(255) NOT NULL UNIQUE,
        `password` VARCHAR(255) NOT NULL,
        `role` ENUM('user', 'admin') NOT NULL DEFAULT 'user',
        `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    $conn->query($sql);

    // Create sensor_data table if it doesn't exist
    $sql = "CREATE TABLE IF NOT EXISTS `sensor_data` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `user_id` INT NULL,
        `node_id` VARCHAR(50) NULL,
        `temperature` DECIMAL(5,2) NULL,
        `humidity` DECIMAL(5,2) NULL,
        `timestamp` DATETIME NOT NULL,
        `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE SET NULL
    )";
    $conn->query($sql);

    // Create indexes if they don't exist
    $conn->query("CREATE INDEX IF NOT EXISTS `idx_sensor_data_user_id` ON `sensor_data`(`user_id`)");
    $conn->query("CREATE INDEX IF NOT EXISTS `idx_sensor_data_timestamp` ON `sensor_data`(`timestamp`)");
    $conn->query("CREATE INDEX IF NOT EXISTS `idx_users_username` ON `users`(`username`)");
}

// Create tables if they don't exist
createTablesIfNotExist($conn);
?> 