const Order = require("../models/Order");

const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      email,
      phone,
      address,
      products,
      total
    } = req.body;

    if (
      !customerName ||
      !email ||
      !phone ||
      !address ||
      !products ||
      products.length === 0 ||
      total === undefined
    ) {
      return res.status(400).json({
        message: "Please provide all order details"
      });
    }

    const order = await Order.create({
      customerName,
      email,
      phone,
      address,
      products,
      total
    });

    res.status(201).json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get all orders
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = { createOrder, getOrders };