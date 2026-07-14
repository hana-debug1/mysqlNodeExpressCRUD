import connection from "../config/database.js";

export const createProduct = async (productData) => {
  const {
    product_name,
    product_url,
    product_brief_description,
    product_description,
    product_img,
    product_link,
    starting_price,
    price_range,
  } = productData;

  const productSql = `
    INSERT INTO products (
      product_url,
      product_name
    )
    VALUES (?, ?)
  `;

  const [productResult] = await connection.promise().query(
    productSql,
    [product_url, product_name]
  );

  const newProductId = productResult.insertId;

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

  await connection.promise().query(descriptionSql, [
    newProductId,
    product_brief_description,
    product_description,
    product_img,
    product_link,
  ]);

  const priceSql = `
    INSERT INTO product_prices (
      product_id,
      starting_price,
      price_range
    )
    VALUES (?, ?, ?)
  `;

  await connection.promise().query(priceSql, [
    newProductId,
    starting_price,
    price_range,
  ]);

  return newProductId;
};