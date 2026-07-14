import mysql from "mysql2";
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// MySQL connection
const connection = mysql.createConnection({
  host: "localhost",
  user: "myDBuser",
  password: "db123",
  database: "myDB",
});

connection.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:");
    console.error(err.message);
    return;
  }

  console.log("Connected to MySQL!");
});

// Route
app.get("/install", installDatabase);
app.post("/add-product", addProduct);

// Handler function
async function installDatabase(req, res) {
  const sqlQueries = [
    `
      CREATE TABLE IF NOT EXISTS products (
        product_id INT AUTO_INCREMENT PRIMARY KEY,
        product_url VARCHAR(500) NOT NULL,
        product_name VARCHAR(255) NOT NULL
      )
    `,

    `
      CREATE TABLE IF NOT EXISTS product_descriptions (
        description_id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT NOT NULL,
        product_brief_description VARCHAR(255) NOT NULL,
        product_description TEXT NOT NULL,
        product_img VARCHAR(1000) NOT NULL,
        product_link VARCHAR(500) NOT NULL,

        FOREIGN KEY (product_id)
          REFERENCES products(product_id)
          ON DELETE CASCADE
          ON UPDATE CASCADE
      )
    `,

    `
      CREATE TABLE IF NOT EXISTS product_prices (
        price_id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT NOT NULL,
        starting_price DECIMAL(10, 2) NOT NULL,
        price_range VARCHAR(255) NOT NULL,

        FOREIGN KEY (product_id)
          REFERENCES products(product_id)
          ON DELETE CASCADE
          ON UPDATE CASCADE
      )
    `,

    `
      CREATE TABLE IF NOT EXISTS users (
        user_id INT AUTO_INCREMENT PRIMARY KEY,
        user_name VARCHAR(255) NOT NULL UNIQUE,
        user_password VARCHAR(255) NOT NULL
      )
    `,

    `
      CREATE TABLE IF NOT EXISTS orders (
        order_id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT NOT NULL,
        user_id INT NOT NULL,

        FOREIGN KEY (product_id)
          REFERENCES products(product_id)
          ON DELETE CASCADE
          ON UPDATE CASCADE,

        FOREIGN KEY (user_id)
          REFERENCES users(user_id)
          ON DELETE CASCADE
          ON UPDATE CASCADE
      )
    `,
  ];

  try {
    for (const sql of sqlQueries) {
      await connection.promise().query(sql);
    }

    res.send("All five tables were created successfully.");
  } catch (err) {
    console.error("Failed to create tables:");
    console.error(err.message);

    res.status(500).send(`Failed to create tables: ${err.message}`);
  }
}

// This function runs when the form sends a POST request
// to the "/add-product" route.
async function addProduct(req, res) {
  // Take each value from req.body
  // and store it in its own variable.
  const {
    product_name,
    product_url,
    product_brief_description,
    product_description,
    product_img,
    product_link,
    starting_price,
    price_range,
  } = req.body;

  // Check whether any required field is empty.
  if (
    !product_name ||
    !product_url ||
    !product_brief_description ||
    !product_description ||
    !product_img ||
    !product_link ||
    !starting_price ||
    !price_range
  ) {
    // Send status 400 when the user submits incomplete data.
    return res.status(400).send("Please complete every field.");
  }

  try {
    // Create the first SQL query.
    // This inserts the main product information.
    const productSql = `
      INSERT INTO products (
        product_url,
        product_name
      )
      VALUES (?, ?)
    `;

    // Run the first query.
    //
    // The question marks are replaced by the values
    // in the array below.
    const [productResult] = await connection.promise().query(
      productSql,
      [product_url, product_name]
    );

    // MySQL automatically creates the product_id.
    //
    // insertId gives us that newly created ID.
    const newProductId = productResult.insertId;

    // Create the second SQL query.
    // This inserts the product description.
    const descriptionSql = `
      INSERT INTO product_descriptions (
        product_id,
        product_brief_description,
        product_description,
        product_img,
        product_link
      )
      VALUES (?, ?, ?, ?, ?)
    `;

    // Insert the description.
    //
    // newProductId connects this description
    // to the product inserted above.
    await connection.promise().query(descriptionSql, [
      newProductId,
      product_brief_description,
      product_description,
      product_img,
      product_link,
    ]);

    // Create the third SQL query.
    // This inserts the product price.
    const priceSql = `
      INSERT INTO product_prices (
        product_id,
        starting_price,
        price_range
      )
      VALUES (?, ?, ?)
    `;

    // Insert the price.
    //
    // Again, newProductId connects the price
    // to the correct product.
    await connection.promise().query(priceSql, [
      newProductId,
      starting_price,
      price_range,
    ]);

    // Show a success message in the terminal.
    console.log(`Product ${newProductId} inserted successfully.`);

    // Send a success message back to the browser.
    res.send(`
      <h1>Product added successfully</h1>
      <p>New product ID: ${newProductId}</p>
      <a href="/">Add another product</a>
    `);
  } catch (err) {
    // This block runs if any database query fails.
    console.error("Failed to insert product.");
    console.error(err.message);

    // Send an error response to the browser.
    res.status(500).send(`
      <h1>Failed to add product</h1>
      <p>${err.message}</p>
      <a href="/">Return to the form</a>
    `);
  }
}

app.listen(port, () => {
  console.log(`Server is successfully listening on port ${port}`);
});