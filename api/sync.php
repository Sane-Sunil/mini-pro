<?php
$is_cli = php_sapi_name() === 'cli';

if (!$is_cli) {
    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit();
    }

    session_start();
    if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
        echo json_encode(['success' => false, 'error' => 'Not authorized']);
        exit();
    }
}

// shared logic starts here
require_once 'db.php';
require_once 'firebase.php';

$fb_data = fetch_all_nodes_data();
$sync_count = 0;

if ($fb_data) {
    foreach ($fb_data as $entry) {
        $temp = $entry['temperature'] ?? null;
        $hum = $entry['humidity'] ?? null;
        $ts = $entry['timestamp'] ?? date('Y-m-d H:i:s');
        $node_id = $entry['node_id'] ?? 'unknown';

        if (!is_numeric($temp) || !is_numeric($hum) || $temp <= 0 || $hum <= 0) continue;

        $stmt = $conn->prepare('SELECT id FROM sensor_data WHERE temperature = ? AND humidity = ? AND timestamp = ? AND node_id = ?');
        $stmt->bind_param('ddss', $temp, $hum, $ts, $node_id);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows == 0) {
            $stmt = $conn->prepare('INSERT INTO sensor_data (user_id, node_id, temperature, humidity, timestamp) VALUES (NULL, ?, ?, ?, ?)');
            $stmt->bind_param('sdds', $node_id, $temp, $hum, $ts);
            if ($stmt->execute()) $sync_count++;
        }
    }
}

echo json_encode(['success' => true, 'synced' => $sync_count]);
