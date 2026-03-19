import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, User } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ mode }) => {
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="brand">
          <BookOpen className="brand-icon" />
          <span className="brand-text">LearnHub</span>
        </Link>
        
        {mode !== 'dashboard' && (
          <nav className="nav-links">
            <Link to="/courses" className="nav-link">Courses</Link>
            <Link to="/courses?filter=free" className="nav-link">Free Lessons</Link>
            <Link to="/student" className="nav-link">Student Area</Link>
            <Link to="/teacher" className="nav-link">Teachers</Link>
          </nav>
        )}

        <div className="nav-actions">
          <button className="btn btn-outline" onClick={() => navigate('/student')}>
            <User size={18} /> Login
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/courses')}>
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
