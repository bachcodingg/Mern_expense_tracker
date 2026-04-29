import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// Available expense categories (must match the backend enum)
const CATEGORIES = ["Food", "Transport", "Housing", "Entertainment", "Health", "Education", "Other"];

function AddExpense() {
  // Form state managed with useState hook
  const [formData, setFormData] = useState({
    description: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().split("T")[0], // Default to today's date
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  // Update form state when any input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form reload behavior
    setError("");

    // Basic client-side validation
    if (!formData.description.trim() || !formData.amount) {
      setError("Please fill in all fields");
      return;
    }

    if (parseFloat(formData.amount) <= 0) {
      setError("Amount must be greater than 0");
      return;
    }

    try {
      setSubmitting(true);
      // POST the new expense to the API
      await axios.post("/api/expenses", {
        ...formData,
        amount: parseFloat(formData.amount),
      });
      // Navigate back to dashboard on success
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add expense");
      console.error("Error creating expense:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-page">
      <h2>Add New Expense</h2>

      {error && <div className="message error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <input
            type="text"
            id="description"
            name="description"
            placeholder="e.g. Grocery shopping"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount (€)</label>
          <input
            type="number"
            id="amount"
            name="amount"
            placeholder="0.00"
            step="0.01"
            min="0.01"
            value={formData.amount}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn-submit" disabled={submitting}>
          {submitting ? "Adding..." : "Add Expense"}
        </button>
      </form>
    </div>
  );
}

export default AddExpense;
