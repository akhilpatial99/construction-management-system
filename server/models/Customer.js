const mongoose = require("mongoose");

// Order Schema
const OrderSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  date: {
    type: String,
    default: () => new Date().toLocaleString()
  }
});


// ✅ Customer Schema
const CustomerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    // ✅ ADD PASSWORD (IMPORTANT)
   

    phone: {
      type: String
    },

    address: {
      type: String
    },

    // ✅ FIXED Orders Schema
    orders: [OrderSchema]

  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Customer",
  CustomerSchema
);