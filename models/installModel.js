// models/installModel.js

import connection from "../config/database.js";

export async function createTables() {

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
            starting_price DECIMAL(10,2) NOT NULL,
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
        `
    ];

    // Execute every SQL query one after another.
    for (const sql of sqlQueries) {
        await connection.promise().query(sql);
    }
}