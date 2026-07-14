import { createProduct } from "../models/productModel.js";

export const addProduct = async (req, res) => {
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
    return res.status(400).send("Please complete every field.");
  }

  try {
    const newProductId = await createProduct(req.body);

    console.log(`Product ${newProductId} inserted successfully.`);

    res.send(`
      <h1>Product added successfully</h1>
      <p>New product ID: ${newProductId}</p>
      <a href="/">Add another product</a>
    `);
  } catch (err) {
    console.error("Failed to insert product:");
    console.error(err.message);

    res.status(500).send(`
      <h1>Failed to add product</h1>
      <p>${err.message}</p>
      <a href="/">Return to the form</a>
    `);
  }
};