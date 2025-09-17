<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

session_start();
require_once 'db.php';

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    echo json_encode(['success' => false, 'error' => 'Not authorized']);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // List users
    $result = $conn->query('SELECT id, username, role, created_at FROM users ORDER BY id ASC');
    $users = [];
    while ($row = $result->fetch_assoc()) {
        $users[] = $row;
    }
    // If ?nodes=1, also fetch node assignments
    if (isset($_GET['nodes']) && $_GET['nodes'] == '1') {
        foreach ($users as &$user) {
            $stmt = $conn->prepare('SELECT node_id FROM user_nodes WHERE user_id = ?');
            $stmt->bind_param('i', $user['id']);
            $stmt->execute();
            $res = $stmt->get_result();
            $user['nodes'] = [];
            while ($n = $res->fetch_assoc()) {
                $user['nodes'][] = $n['node_id'];
            }
        }
    }
    echo json_encode(['success' => true, 'users' => $users]);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    // Assign nodes to user
    if (isset($data['assign_nodes']) && $data['assign_nodes'] && isset($data['user_id']) && isset($data['node_ids']) && is_array($data['node_ids'])) {
        $user_id = $data['user_id'];
        $node_ids = $data['node_ids'];
        // Remove old assignments
        $stmt = $conn->prepare('DELETE FROM user_nodes WHERE user_id = ?');
        $stmt->bind_param('i', $user_id);
        $stmt->execute();
        // Add new assignments
        foreach ($node_ids as $node_id) {
            $stmt = $conn->prepare('INSERT INTO user_nodes (user_id, node_id) VALUES (?, ?)');
            $stmt->bind_param('is', $user_id, $node_id);
            $stmt->execute();
        }
        echo json_encode(['success' => true]);
        exit();
    }
    $username = $data['username'] ?? '';
    $password = $data['password'] ?? '';
    $role = $data['role'] ?? 'user';
    if (!$username || !$password) {
        echo json_encode(['success' => false, 'error' => 'Username and password required']);
        exit();
    }
    $hashed = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $conn->prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)');
    $stmt->bind_param('sss', $username, $hashed, $role);
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'id' => $conn->insert_id]);
    } else {
        echo json_encode(['success' => false, 'error' => $conn->error]);
    }
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);
    $id = $data['id'] ?? null;
    $username = $data['username'] ?? null;
    $password = $data['password'] ?? null;
    $role = $data['role'] ?? null;
    if (!$id || !$username || !$role) {
        echo json_encode(['success' => false, 'error' => 'ID, username, and role required']);
        exit();
    }
    if ($password) {
        $hashed = password_hash($password, PASSWORD_DEFAULT);
        $stmt = $conn->prepare('UPDATE users SET username = ?, password = ?, role = ? WHERE id = ?');
        $stmt->bind_param('sssi', $username, $hashed, $role, $id);
    } else {
        $stmt = $conn->prepare('UPDATE users SET username = ?, role = ? WHERE id = ?');
        $stmt->bind_param('ssi', $username, $role, $id);
    }
    if ($stmt->execute()) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'error' => $conn->error]);
    }
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    $data = json_decode(file_get_contents('php://input'), true);
    $id = $data['id'] ?? null;
    if (!$id) {
        echo json_encode(['success' => false, 'error' => 'ID required']);
        exit();
    }
    $stmt = $conn->prepare('DELETE FROM users WHERE id = ?');
    $stmt->bind_param('i', $id);
    if ($stmt->execute()) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'error' => $conn->error]);
    }
    exit();
}

echo json_encode(['success' => false, 'error' => 'Invalid request']);
?> 