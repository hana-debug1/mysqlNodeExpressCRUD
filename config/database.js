import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "myDBuser",
  password: "db123",
  database: "myDB",
});

connection.connect((err) => {
  if (err) {
    console.error("Database connection failed:");
    console.error(err.message);
    return;
  }

  console.log("Connected to MySQL!");
});

export default connection;