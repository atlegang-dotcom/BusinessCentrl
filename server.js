const mysql = require("mysql2");
const express = require("express");
const bc = express();

const adminSql = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_ADMIN_USER,
  password: process.env.DB_ADMIN_PASSWORD,
  database: process.env.DB_NAME,
  allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY,
  waitForConnections: true,
  connectionLimit: 10
});

const userSql = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY,
  waitForConnections: true,
  connectionLimit: 10
});

adminSql.getConnection((err, conn) => {
  if (err) {
    console.log(`Something happened: ${err.message}`);
    return;
  }
  console.log("connected to database");
  conn.release();
});

userSql.getConnection((err, conn) => {
  if (err) {
    console.log(`Something happened: ${err.message}`);
    return;
  }
  console.log("connected to database");
  conn.release();
});

module.exports = { bc, adminSql, userSql, aSqlp: adminSql.promise, uSqlp: userSql.promise };