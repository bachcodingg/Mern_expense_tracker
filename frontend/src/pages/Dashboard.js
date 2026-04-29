import React, { useState, useEffect } from "react";
import axios from "axios";
import ExpenseItem from "../components/ExpenseItem";

// Available categories for filtering
const CATEGORIES = ["All", "Food", "Transport", "Housing", "Entertainment", "Health", "Education", "Other"];

function Dashboard() {
  // State variables for expenses, summary data, loading status, and filters
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ summary: [], grandTotal: 0 });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  // Fetch all expenses and summary data when component mounts
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Use Promise.all to fetch expenses and summary in parallel for better performance
      const [expensesRes, summaryRes] = await Promise.all([
        axios.get("/api/expenses"),
        axios.get("/api/expenses/summary"),
      ]);
      setExpenses(expensesRes.data);
      setSummary(summaryRes.data);
      setError("");
    } catch (err) {
      setError("Failed to load expenses. Is the server running?");
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Handle deleting an expense
  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/expenses/${id}`);
      // Update state locally to avoid refetching everything
      setExpenses(expenses.filter((exp) => exp._id !== id));
      // Refetch summary since totals have changed
      const summaryRes = await axios.get("/api/expenses/summary");
      setSummary(summaryRes.data);
    } catch (err) {
      setError("Failed to delete expense");
      console.error("Error deleting:", err);
    }
  };

  // Filter expenses based on the selected category
  const filteredExpenses =
    filter === "All" ? expenses : expenses.filter((exp) => exp.category === filter);

  if (loading) {
    return <div className="loading">Loading expenses...</div>;
  }

  return (
    <div>
      {error && <div className="message error">{error}</div>}

      {/* Summary section showing total and per-category breakdown */}
      <div className="summary">
        <div className="summary-card total">
          <h3>Total Spent</h3>
          <div className="amount">€{summary.grandTotal.toFixed(2)}</div>
        </div>
        <div className="summary-card">
          <h3>Transactions</h3>
          <div className="amount">{expenses.length}</div>
        </div>
        <div className="summary-card">
          <h3>Categories Used</h3>
          <div className="amount">{summary.summary.length}</div>
        </div>
      </div>

      {/* Category breakdown list */}
      {summary.summary.length > 0 && (
        <div className="summary-card" style={{ marginBottom: "30px" }}>
          <h3 style={{ textAlign: "left", marginBottom: "12px" }}>Breakdown by Category</h3>
          {summary.summary.map((cat) => (
            <div className="category-bar" key={cat._id}>
              <span className="category-name">{cat._id}</span>
              <span>{cat.count} items</span>
              <span className="category-amount">€{cat.totalAmount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}

      {/* Filter buttons for categories */}
      <div className="expense-list">
        <h2>Expenses</h2>
        <div className="filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Render the filtered list of expenses */}
        {filteredExpenses.length === 0 ? (
          <p className="empty-message">
            {filter === "All"
              ? "No expenses yet. Add your first one!"
              : `No expenses in "${filter}" category.`}
          </p>
        ) : (
          filteredExpenses.map((expense) => (
            <ExpenseItem key={expense._id} expense={expense} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
