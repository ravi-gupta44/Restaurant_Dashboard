import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MenuManagement from './components/MenuManagement';
import OrdersDashboard from './components/OrdersDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="navbar-container">
            <h1 className="navbar-logo">
              <span className="logo-icon">🍽️</span>
              Restaurant Admin
            </h1>
            <ul className="navbar-menu">
              <li>
                <Link to="/" className="navbar-link">
                  <span className="nav-icon">📋</span>
                  Menu Management
                </Link>
              </li>
              <li>
                <Link to="/orders" className="navbar-link">
                  <span className="nav-icon">📦</span>
                  Orders
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<MenuManagement />} />
            <Route path="/orders" element={<OrdersDashboard />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 Restaurant Admin Dashboard - Eatoes Intern Assessment</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;