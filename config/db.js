const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "mydatabase",
  password: "1347",
  port: 5432,
});

module.exports = pool;