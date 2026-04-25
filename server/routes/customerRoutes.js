const express = require("express");
const router = express.Router();

const Customer = require("../models/Customer");
const mongoose = require("mongoose");


// ✅ CREATE Customer
router.post("/", async (req, res) => {
  try {

    const { name, email, phone, address } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and Email required"
      });
    }

    const existingCustomer =
      await Customer.findOne({ email });

    if (existingCustomer) {
      return res.status(400).json({
        success: false,
        message: "Customer already exists",
      });
    }

    const newCustomer = new Customer({
      name,
      email,
      phone,
      address,
      orders: []
    });

    await newCustomer.save();

    res.status(201).json({
      success: true,
      message: "Customer added successfully",
      customer: newCustomer,
    });

  } catch (error) {

    console.log("CREATE ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});


// ✅ GET ALL Customers
router.get("/", async (req, res) => {
  try {

    const customers =
      await Customer.find();

    res.json(customers);

  } catch (error) {

    console.log("GET ALL ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});


// ✅ GET Customer by ID
router.get("/:id", async (req, res) => {
  try {

    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Customer ID",
      });
    }

    const customer =
      await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    if (!customer.orders) {
      customer.orders = [];
    }

    res.json(customer);

  } catch (error) {

    console.log("GET BY ID ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});


// ✅ ADD ORDER
router.post("/:id/order", async (req, res) => {
  try {

    const { category, quantity, price } = req.body;

    const customer =
      await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    if (!customer.orders) {
      customer.orders = [];
    }

    const newOrder = {
      category,
      quantity,
      price,
      date: new Date().toLocaleString()
    };

    customer.orders.push(newOrder);

    await customer.save();

    res.json({
      success: true,
      message: "Order added successfully",
      customer
    });

  } catch (error) {

    console.log("ADD ORDER ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});


// ✅ EDIT ORDER (🔥 THIS WAS MISSING)
router.put("/:id/order/:index", async (req, res) => {
  try {

    const { category, quantity, price } = req.body;

    const customer =
      await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    const index = req.params.index;

    if (!customer.orders[index]) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    customer.orders[index] = {
      category,
      quantity,
      price,
      date: new Date().toLocaleString()
    };

    await customer.save();

    res.json({
      success: true,
      message: "Order updated successfully",
      customer
    });

  } catch (error) {

    console.log("EDIT ORDER ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});


//  DELETE ORDER
router.delete("/:id/order/:index", async (req, res) => {
  try {

    const customer =
      await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    customer.orders.splice(req.params.index, 1);

    await customer.save();

    res.json({
      success: true,
      message: "Order deleted successfully",
      customer
    });

  } catch (error) {

    console.log("DELETE ORDER ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});

module.exports = router;