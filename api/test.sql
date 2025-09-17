-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 04, 2025 at 06:44 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `test`
--

-- --------------------------------------------------------

--
-- Table structure for table `sensor_data`
--

CREATE TABLE `sensor_data` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `node_id` varchar(50) DEFAULT NULL,
  `temperature` decimal(5,2) DEFAULT NULL,
  `humidity` decimal(5,2) DEFAULT NULL,
  `timestamp` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `sensor_data`
--

INSERT INTO `sensor_data` (`id`, `user_id`, `node_id`, `temperature`, `humidity`, `timestamp`, `created_at`) VALUES
(3, NULL, 'node1', 20.00, 10.00, '2025-08-01 11:50:01', '2025-08-01 05:47:55'),
(4, NULL, 'node1', 223.00, 47.00, '2025-08-01 11:50:02', '2025-08-01 09:51:32'),
(5, NULL, 'node1', 22.00, 47.00, '2025-08-01 11:50:02', '2025-08-01 10:04:24'),
(6, NULL, 'node1', 22.00, 40.00, '2025-08-01 11:50:02', '2025-08-01 10:13:39'),
(7, NULL, 'node1', 22.00, 4.00, '2025-08-01 11:50:03', '2025-08-01 10:28:58'),
(8, NULL, 'node1', 2.00, 400.00, '2025-08-01 11:50:03', '2025-08-01 14:40:20'),
(9, NULL, 'node1', 2.00, 40.00, '2025-08-01 11:50:03', '2025-08-01 14:40:36'),
(10, NULL, 'node1', 2.00, 20.00, '2025-08-01 11:50:03', '2025-08-01 14:41:47'),
(11, NULL, 'node1', 2.00, 20.00, '2025-08-01 11:50:04', '2025-08-01 14:59:28'),
(12, NULL, 'node1', 2.00, 20.00, '2025-08-01 11:50:05', '2025-08-01 14:59:44'),
(13, NULL, 'node1', 2.00, 20.00, '2025-08-04 11:50:05', '2025-08-04 04:42:51');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') NOT NULL DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `role`, `created_at`) VALUES
(1, 'admin', '$2y$10$11aatjGCNcS99zCXRPVlR.LSQER6unlBxXJf0kVwdEI9M54izZ1K.', 'admin', '2025-08-01 04:22:41'),
(2, 'a', '$2y$10$EnDzoa0S8xoJ5XBjbQtJ1.menj2BbcCKwugDs0MexoI4.dJcCP7DK', 'user', '2025-08-01 04:40:32');

-- --------------------------------------------------------

--
-- Table structure for table `user_nodes`
--

CREATE TABLE `user_nodes` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `node_id` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `user_nodes`
--

INSERT INTO `user_nodes` (`id`, `user_id`, `node_id`) VALUES
(5, 2, 'node1');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `sensor_data`
--
ALTER TABLE `sensor_data`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_sensor_data_user_id` (`user_id`),
  ADD KEY `idx_sensor_data_timestamp` (`timestamp`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD KEY `idx_users_username` (`username`);

--
-- Indexes for table `user_nodes`
--
ALTER TABLE `user_nodes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_user_node` (`user_id`,`node_id`),
  ADD KEY `idx_user_nodes_user_id` (`user_id`),
  ADD KEY `idx_user_nodes_node_id` (`node_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `sensor_data`
--
ALTER TABLE `sensor_data`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `user_nodes`
--
ALTER TABLE `user_nodes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `sensor_data`
--
ALTER TABLE `sensor_data`
  ADD CONSTRAINT `sensor_data_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `user_nodes`
--
ALTER TABLE `user_nodes`
  ADD CONSTRAINT `user_nodes_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
