import React from "react";
import { Link } from "react-router-dom";

// Header component displayed at the top of every page
function Header() {
  return (
    <header className="header">
      <h1>Expense Tracker</h1>
      <nav>
        <Link to="/">Dashboard</Link>
        <Link to="/add">+ Add Expense</Link>
      </nav>
    </header>
  );
}

export default Header;
