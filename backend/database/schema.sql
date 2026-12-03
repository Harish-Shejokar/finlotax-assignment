-- Run this file once to create the database and table.
CREATE DATABASE IF NOT EXISTS finlotax;
USE finlotax;

CREATE TABLE IF NOT EXISTS service_requests (
  id           INT AUTO_INCREMENT PRIMARY KEY,   -- Request ID
  client_name  VARCHAR(100) NOT NULL,
  email        VARCHAR(150) NOT NULL,
  company_name VARCHAR(150) NOT NULL,
  service_type ENUM('Bookkeeping', 'Payroll', 'Tax Filing', 'CFO Advisory', 'Business Incorporation') NOT NULL,
  description  TEXT,
  priority     ENUM('Low', 'Medium', 'High') NOT NULL DEFAULT 'Medium',
  status       ENUM('Pending', 'In Progress', 'Completed') NOT NULL DEFAULT 'Pending',
  due_date     DATE NOT NULL,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
