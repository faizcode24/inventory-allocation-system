exports.createOrder = async (client, order) => {
  const res = await client.query(
    "INSERT INTO orders (product_id, quantity, status) VALUES ($1, $2, $3) RETURNING *",
    [order.productId, order.quantity, order.status]
  );
  return res.rows[0];
};