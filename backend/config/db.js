const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

// Create connection using your provided details
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'admin',
  password: 'admin1234',
  multipleStatements: true // Allow multiple SQL statements for initial setup
});

connection.connect(err => {
  if (err) {
    console.error('Error connecting to MySQL:', err.stack);
    return;
  }
  console.log('Connected to MySQL successfully.');
  setupDatabase();
});

function setupDatabase() {
  const sql = `
    CREATE DATABASE IF NOT EXISTS lostandfound_db;
    USE lostandfound_db;

    CREATE TABLE IF NOT EXISTS USER (
      user_id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      phone VARCHAR(50),
      role VARCHAR(50) DEFAULT 'user'
    );

    CREATE TABLE IF NOT EXISTS LOCATION (
      location_id INT AUTO_INCREMENT PRIMARY KEY,
      location_name VARCHAR(255) NOT NULL,
      description TEXT
    );

    CREATE TABLE IF NOT EXISTS ITEM (
      item_id INT AUTO_INCREMENT PRIMARY KEY,
      item_name VARCHAR(255) NOT NULL,
      description TEXT,
      category VARCHAR(100),
      date_reported DATE,
      status VARCHAR(50) DEFAULT 'lost',
      location VARCHAR(255),
      reported_by VARCHAR(255)
    );

    -- Drop foreign keys if they exist to allow type changes
    SET @fk1 = (SELECT CONSTRAINT_NAME FROM information_schema.key_column_usage WHERE TABLE_SCHEMA = 'lostandfound_db' AND TABLE_NAME = 'ITEM' AND COLUMN_NAME = 'location_id' AND REFERENCED_TABLE_NAME IS NOT NULL LIMIT 1);
    SET @query1 = IF(@fk1 IS NOT NULL, CONCAT('ALTER TABLE ITEM DROP FOREIGN KEY ', @fk1), 'SELECT 1');
    PREPARE stmt1 FROM @query1;
    EXECUTE stmt1;
    DEALLOCATE PREPARE stmt1;

    SET @fk2 = (SELECT CONSTRAINT_NAME FROM information_schema.key_column_usage WHERE TABLE_SCHEMA = 'lostandfound_db' AND TABLE_NAME = 'ITEM' AND COLUMN_NAME = 'reported_by' AND REFERENCED_TABLE_NAME IS NOT NULL LIMIT 1);
    SET @query2 = IF(@fk2 IS NOT NULL, CONCAT('ALTER TABLE ITEM DROP FOREIGN KEY ', @fk2), 'SELECT 1');
    PREPARE stmt2 FROM @query2;
    EXECUTE stmt2;
    DEALLOCATE PREPARE stmt2;

    -- Ensure reported_by is VARCHAR
    ALTER TABLE ITEM MODIFY COLUMN reported_by VARCHAR(255);
    
    -- Try to add location column if it's missing (fails silently if it exists)
    SET @exists = (SELECT COUNT(*) FROM information_schema.columns WHERE table_name = 'ITEM' AND column_name = 'location' AND table_schema = 'lostandfound_db');
    SET @query = IF(@exists = 0, 'ALTER TABLE ITEM ADD COLUMN location VARCHAR(255)', 'SELECT 1');
    PREPARE stmt FROM @query;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;

    -- If location_id exists and location is empty, move data
    SET @exists_id = (SELECT COUNT(*) FROM information_schema.columns WHERE table_name = 'ITEM' AND column_name = 'location_id' AND table_schema = 'lostandfound_db');
    SET @query_move = IF(@exists_id > 0, 'UPDATE ITEM SET location = location_id WHERE location IS NULL OR location = \"\"', 'SELECT 1');
    PREPARE stmt_move FROM @query_move;
    EXECUTE stmt_move;
    DEALLOCATE PREPARE stmt_move;

    -- Insert initial data if tables are empty
    INSERT IGNORE INTO LOCATION (location_id, location_name, description) VALUES 
    (1, 'Main Cafeteria', 'Central campus food court'),
    (2, 'Campus Library', 'Quiet study area'),
    (3, 'Engineering Building', 'East wing'),
    (4, 'Student Center', 'Main hub'),
    (5, 'Gymnasium', 'Sports center');

    INSERT IGNORE INTO USER (user_id, name, email, phone, role) VALUES 
    (1, 'Admin User', 'admin@school.edu', '123-456-7890', 'admin'),
    (2, 'John Doe', 'john.doe@school.edu', '555-0101', 'user');
  `;

  connection.query(sql, (err) => {
    if (err) console.error('Error setting up database tables:', err.message);
    else console.log('MySQL Database and Tables ready.');
  });
}

// Export a promise-based pool for the controllers
const pool = mysql.createPool({
  host: 'localhost',
  user: 'admin',
  password: 'admin1234',
  database: 'lostandfound_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
}).promise();

module.exports = pool;
