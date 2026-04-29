import React from "react";
import { FaTrash } from "react-icons/fa";

// Displays a single expense with its details and a delete button
function ExpenseItem({ expense, onDelete }) {
  // Format the date to a readable string
  const formattedDate = new Date(expense.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="expense-item">
      <div className="expense-info">
        <h3>{expense.description}</h3>
        <p>{formattedDate}</p>
      </div>
      <span className="expense-category">{expense.category}</span>
      <span className="expense-amount">€{expense.amount.toFixed(2)}</span>
      <button
        className="btn-delete"
        onClick={() => onDelete(expense._id)}
        title="Delete expense"
      >
        <FaTrash />
      </button>
    </div>
  );
}

export default ExpenseItem;
