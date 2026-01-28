const db = require("../models/db");
const productRepo = require("../repositories/product.repository");
const orderRepo = require("../repositories/order.repository");

exports.placeOrder = async ({ productId, quantity }) => {
  const client = await db.connect();
  try {
    await client.query("BEGIN");

    const product = await productRepo.findByIdForUpdate(client, productId);
    if (!product) throw new Error("Product not found");
    if (product.stock < quantity) throw new Error("Insufficient stock");

    await productRepo.updateStock(client, productId, product.stock - quantity);
    const order = await orderRepo.createOrder(client, {
      productId,
      quantity,
      status: "SUCCESS",
    });

    await client.query("COMMIT");
    return order;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};