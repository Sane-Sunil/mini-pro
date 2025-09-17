<?php
require_once 'config.php';

function fetch_firebase_data($node_path = null) {
    global $firebase_url, $firebase_api_key;
    
    // If no specific node path, fetch from root level
    if ($node_path === null) {
        $url = $firebase_url . '.json?auth=' . $firebase_api_key;
    } else {
        $url = $firebase_url . $node_path . '.json?auth=' . $firebase_api_key;
    }
    
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
    curl_setopt($ch, CURLOPT_TIMEOUT, 30);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    
    $output = curl_exec($ch);
    $http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    if ($http_code === 200) {
        $data = json_decode($output, true);
        
        // Handle different data structures
        if ($data) {
            $transformed_data = [];
            
            // If data has temperature and humidity at root level
            if (isset($data['temperature']) && isset($data['humidity'])) {
                $temp_value = $data['temperature']['value'] ?? $data['temperature'];
                $hum_value = $data['humidity']['value'] ?? $data['humidity'];
                $temp_timestamp = $data['temperature']['timestamp'] ?? null;
                $hum_timestamp = $data['humidity']['timestamp'] ?? null;
                
                // Use the timestamp from temperature or humidity, or current time
                $timestamp = $temp_timestamp ?: $hum_timestamp ?: date('Y-m-d H:i:s');
                
                // Convert time-only timestamp to full datetime
                if ($timestamp && !strpos($timestamp, '-')) {
                    $timestamp = date('Y-m-d ') . $timestamp;
                }
                
                $record = [
                    'node_id' => $node_path ?: 'root',
                    'temperature' => is_numeric($temp_value) ? $temp_value : null,
                    'humidity' => is_numeric($hum_value) ? $hum_value : null,
                    'timestamp' => $timestamp
                ];
                
                $transformed_data[] = $record;
            }
            
            return $transformed_data;
        }
        
        return [];
    } else {
        error_log("Firebase API Error: HTTP $http_code - $output");
        return [];
    }
}

// Function to fetch data from all nodes
function fetch_all_nodes_data() {
    global $firebase_url, $firebase_api_key;
    
    $all_data = [];
    
    // First, get the root level data
    $root_data = fetch_firebase_data();
    if (!empty($root_data)) {
        $all_data = array_merge($all_data, $root_data);
    }
    
    // Then check for common node patterns
    $node_patterns = [
        'node1', 'node2', 'node3', 'node4', 'node5',
        'sensor1', 'sensor2', 'sensor3', 'sensor4', 'sensor5',
        'device1', 'device2', 'device3', 'device4', 'device5',
        'station1', 'station2', 'station3', 'station4', 'station5'
    ];
    
    foreach ($node_patterns as $node) {
        $node_data = fetch_firebase_data($node);
        if (!empty($node_data)) {
            $all_data = array_merge($all_data, $node_data);
        }
    }
    
    return $all_data;
}

// Alternative method using Firebase Admin SDK (if you have service account)
function fetch_firebase_data_with_service_account() {
    global $firebase_url, $firebase_project_id;
    
    // This would require Firebase Admin SDK for PHP
    // You would need to install it via Composer and use service account credentials
    // For now, we'll use the simpler API key method above
    
    return fetch_firebase_data();
}
?> 