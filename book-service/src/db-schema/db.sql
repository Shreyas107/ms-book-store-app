CREATE DATABASE IF NOT EXISTS book_service_db;
USE book_service_db;

-- TABLES
-- 1. Books Table
CREATE TABLE books (
book_id INT AUTO_INCREMENT PRIMARY KEY,
title VARCHAR(255) NOT NULL,
author VARCHAR(255) NOT NULL,
description TEXT,
price DECIMAL(10, 2) NOT NULL, 
stock INT DEFAULT 0,
release_year INT,
cover_image_url VARCHAR(255), 
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Categories Table
CREATE TABLE categories (
category_id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100) NOT NULL UNIQUE,
description TEXT,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Book Category Table
CREATE TABLE book_categories (
  book_id INT,
  category_id INT,
  PRIMARY KEY (book_id, category_id),
  FOREIGN KEY (book_id) REFERENCES books(book_id),
  FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- VIEWS
CREATE VIEW book_with_categories AS
SELECT 
  b.book_id, b.title, b.author, b.description AS book_description,
  b.price, b.stock, b.release_year, b.cover_image_url,
  c.category_id, c.name AS category_name, c.description AS category_description
FROM book_categories j
INNER JOIN books b ON j.book_id = b.book_id
INNER JOIN categories c ON j.category_id = c.category_id;
