1. Folder Structure


2. Install
npm init -y
npm install express mysql2 express-session



3. MySQL Setup

Run this in phpMyAdmin:

CREATE DATABASE notes_app;

USE notes_app;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50),
  password VARCHAR(50)
);

CREATE TABLE notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  content TEXT
);



▶️ Run
node server.js

👉 Open:

http://localhost:3000