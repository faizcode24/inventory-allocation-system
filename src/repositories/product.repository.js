exports.findByIdForUpdate = async (client, id) => {
  const res = await client.query(
    "SELECT * FROM products WHERE id = $1 FOR UPDATE",
    [id]
  );
  return res.rows[0];
};

exports.updateStock = async (client, id, stock) => {
  await client.query(
    "UPDATE products SET stock = $1 WHERE id = $2",
    [stock, id]
  );
};