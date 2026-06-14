const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const router = express.Router();

const cartFilePath = path.join(
  __dirname,
  "../data/cart.json"
);

// GET CART ITEMS

router.get("/", async (req, res) => {
  try {
    const data = await fs.readFile(
      cartFilePath,
      "utf-8"
    );

    const cartItems = JSON.parse(data);

    res.status(200).json(cartItems);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch cart",
    });
  }
});

// ADD TO CART

router.post("/", async (req, res) => {
  try {
    const product = req.body;

    const data = await fs.readFile(
      cartFilePath,
      "utf-8"
    );

    const cartItems = JSON.parse(data);

    cartItems.push(product);

    await fs.writeFile(
      cartFilePath,
      JSON.stringify(cartItems, null, 2)
    );

    res.status(201).json({
      message: "Product added to cart",
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to add product",
    });
  }
});

// DELETE SINGLE ITEM

router.delete("/:id", async (req, res) => {
  try {
    const index = Number(req.params.id);

    const data = await fs.readFile(
      cartFilePath,
      "utf-8"
    );

    let cartItems = JSON.parse(data);

    cartItems = cartItems.filter(
      (_, i) => i !== index
    );

    await fs.writeFile(
      cartFilePath,
      JSON.stringify(cartItems, null, 2)
    );

    res.status(200).json({
      message: "Product removed",
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to remove product",
    });
  }
});

// CLEAR ENTIRE CART

router.delete("/", async (req, res) => {
  try {
    await fs.writeFile(
      cartFilePath,
      JSON.stringify([], null, 2)
    );

    res.status(200).json({
      message: "Cart Cleared Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to clear cart",
    });
  }
});

module.exports = router;