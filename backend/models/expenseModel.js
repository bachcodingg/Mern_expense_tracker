const mongoose = require("mongoose");

// Define the schema for an expense document
const expenseSchema = mongoose.Schema(
  {
    description: {
      type: String,
      required: [true, "Please add a description"],
      trim: true,
    },
    amount: {
      type: Number,
      required: [true, "Please add an amount"],
      min: [0.01, "Amount must be greater than 0"],
    },
    category: {
      type: String,
      required: [true, "Please select a category"],
      enum: ["Food", "Transport", "Housing", "Entertainment", "Health", "Education", "Other"],
      default: "Other",
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields automatically
  }
);

module.exports = mongoose.model("Expense", expenseSchema);
