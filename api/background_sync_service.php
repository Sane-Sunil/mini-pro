<?php
// Set unlimited execution time for continuous running
// set_time_limit(0);
ini_set('memory_limit', '256M');

require_once 'db.php';
require_once 'firebase.php';

// Log file for monitoring
$log_file = __DIR__ . '/sync_service.log';

function writeLog($message) {
    global $log_file;
    $timestamp = date('Y-m-d H:i:s');
    $log_entry = "[$timestamp] $message\n";
    file_put_contents($log_file, $log_entry, FILE_APPEND | LOCK_EX);
    echo $log_entry; // Also output to console
}

function backgroundSync() {
    global $conn;
    
    try {
        writeLog("Fetching data from Firebase...");
        $fb_data = fetch_all_nodes_data();
        
        if ($fb_data) {
            writeLog("Received " . count($fb_data) . " data points from Firebase");
            $sync_count = 0;
            
            foreach ($fb_data as $i => $entry) {
                $temp = $entry['temperature'] ?? null;
                $hum = $entry['humidity'] ?? null;
                $ts = $entry['timestamp'] ?? date('Y-m-d H:i:s');
                $node_id = $entry['node_id'] ?? 'unknown';
                
                writeLog("Processing entry $i: node=$node_id, temp=$temp, hum=$hum, ts=$ts");
                
                // Convert time-only timestamp to full datetime if needed
                if ($ts && !strpos($ts, '-') && !strpos($ts, 'T')) {
                    $ts = date('Y-m-d ') . $ts;
                    writeLog("Converted timestamp to: $ts");
                }
                
                // Validate data - allow one valid value
                $validTemp = is_numeric($temp) && $temp > 0;
                $validHum = is_numeric($hum) && $hum > 0;
                
                if (!$validTemp && !$validHum) {
                    writeLog("❌ Skipping invalid data from $node_id: Temp=$temp, Humidity=$hum");
                    continue;
                }
                
                // Handle NULL values in duplicate check
                $temp = $validTemp ? (float)$temp : null;
                $hum = $validHum ? (float)$hum : null;
                
                writeLog("Checking for duplicates: node=$node_id, ts=$ts, temp=$temp, hum=$hum");
                
                // Check for duplicates using NULL-safe comparison
                $sql = "SELECT id FROM sensor_data 
                        WHERE node_id = ? 
                        AND timestamp = ?
                        AND (temperature <=> ? OR (temperature IS NULL AND ? IS NULL))
                        AND (humidity <=> ? OR (humidity IS NULL AND ? IS NULL))";
                
                $stmt = $conn->prepare($sql);
                $stmt->bind_param('ssdddd', $node_id, $ts, $temp, $temp, $hum, $hum);
                $stmt->execute();
                $result = $stmt->get_result();
                
                if ($result->num_rows == 0) {
                    writeLog("No duplicate found, inserting new record");
                    // Insert new data
                    $stmt = $conn->prepare('INSERT INTO sensor_data (user_id, node_id, temperature, humidity, timestamp) VALUES (NULL, ?, ?, ?, ?)');
                    $stmt->bind_param('sdds', $node_id, $temp, $hum, $ts);
                    if ($stmt->execute()) {
                        $sync_count++;
                        $logTemp = $temp ?? 'NULL';
                        $logHum = $hum ?? 'NULL';
                        writeLog("✅ New data synced from $node_id: Temp=$logTemp, Humidity=$logHum at $ts");
                    } else {
                        writeLog("❌ Insert failed for $node_id: " . $stmt->error);
                    }
// Main loop
writeLog("🚀 Background sync service started");

while (true) {
    try {
        backgroundSync();
        sleep(1); // Wait 1 second before next sync
    } catch (Exception $e) {
        writeLog("❌ Critical error: " . $e->getMessage());
        sleep(2); 
    }
}
?>
