const router = require("express").Router();
const { placeOrder } = require("../controllers/order.controller");

router.post("/order", placeOrder);

module.exports = router;