const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "phpgurukul_clone",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
