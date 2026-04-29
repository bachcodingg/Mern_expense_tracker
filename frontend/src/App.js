import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import "./App.css";

// Main App component using React Router for navigation
function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddExpense />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
