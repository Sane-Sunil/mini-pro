<?php
session_start();
require_once 'db.php';
header('Content-Type: application/json');

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    echo json_encode(['success' => false, 'error' => 'Not authorized']);
    exit();
}

if ($conn->query('DELETE FROM sensor_data')) {
    echo json_encode(['success' => true, 'message' => 'All sensor data deleted']);
} else {
    echo json_encode(['success' => false, 'error' => $conn->error]);
}
$conn->close();
?> 