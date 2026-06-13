const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const router = express.Router();

const ordersFilePath = path.join(
  __dirname,
  "../data/orders.json"
);

// GET ALL ORDERS

router.get("/", async (req, res) => {
  try {
    const data = await fs.readFile(
      ordersFilePath,
      "utf-8"
    );

    const orders = JSON.parse(data);

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch orders",
    });
  }
});

// PLACE ORDER

router.post("/", async (req, res) => {
  try {
    const order = req.body;

    const data = await fs.readFile(
      ordersFilePath,
      "utf-8"
    );

    const orders = JSON.parse(data);

    const newOrder = {
      id: Date.now(),
      ...order,
      createdAt: new Date(),
    };

    orders.push(newOrder);

    await fs.writeFile(
      ordersFilePath,
      JSON.stringify(orders, null, 2)
    );

    res.status(201).json({
      message: "Order Placed Successfully",
      order: newOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to place order",
    });
  }
});

module.exports = router;