const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "notes_app",
  port: 3307   // important (your XAMPP fix)
});

db.connect(err => {
  if (err) throw err;
  console.log("DB Connected");
});

module.exports = db;