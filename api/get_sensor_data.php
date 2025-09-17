<?php
session_start();
require_once 'db.php';
require_once 'firebase.php';
// require_once 'background_sync_service.php';

// Set JSON header
header('Content-Type: application/json');

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'error' => 'Not authenticated']);
    exit();
}

$user_id = $_SESSION['user_id'];
$user_role = $_SESSION['role'];

try {
    if ($user_role === 'admin') {
        // Admin: fetch only the latest 10 rows from MySQL, newest at the top, break ties with id
        $stmt = $conn->prepare('SELECT node_id, user_id, temperature, humidity, timestamp FROM sensor_data ORDER BY timestamp DESC, id DESC LIMIT 10');
        $stmt->execute();
        $result = $stmt->get_result();
        $data = [];
        while ($row = $result->fetch_assoc()) {
            $data[] = [
                'node_id' => $row['node_id'] ?: 'root',
                'user_id' => $row['user_id'],
                'temperature' => $row['temperature'],
                'humidity' => $row['humidity'],
                'timestamp' => $row['timestamp']
            ];
        }
    } else {
        // User: fetch assigned node_ids
        $stmt = $conn->prepare('SELECT node_id FROM user_nodes WHERE user_id = ?');
        $stmt->bind_param('i', $user_id);
        $stmt->execute();
        $res = $stmt->get_result();
        $nodes = [];
        while ($n = $res->fetch_assoc()) {
            $nodes[] = $n['node_id'];
        }
        if (empty($nodes)) $nodes = ['']; // Prevent SQL error
        // Build dynamic IN clause
        $in = str_repeat('?,', count($nodes) - 1) . '?';
        $types = str_repeat('s', count($nodes));
        $query = "SELECT node_id, user_id, temperature, humidity, timestamp FROM sensor_data WHERE node_id IN ($in) ORDER BY timestamp DESC, id DESC LIMIT 10";
        $stmt = $conn->prepare($query);
        $stmt->bind_param($types, ...$nodes);
        $stmt->execute();
        $result = $stmt->get_result();
        $data = [];
        while ($row = $result->fetch_assoc()) {
            $data[] = [
                'node_id' => $row['node_id'] ?: 'root',
                'user_id' => $row['user_id'],
                'temperature' => $row['temperature'],
                'humidity' => $row['humidity'],
                'timestamp' => $row['timestamp']
            ];
        }
    }

    echo json_encode([
        'success' => true,
        'data' => array_values($data),
        'count' => count($data),
        'timestamp' => date('Y-m-d H:i:s'),
        'last_update' => !empty($data) ? $data[0]['timestamp'] : null
    ]);

} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'error' => 'Error: ' . $e->getMessage()
    ]);
}

$conn->close(); 