import React from 'react';
import './Footer.css';
import { BookOpen, Twitter, Youtube, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <div className="footer-brand">
            <BookOpen className="brand-icon" />
            <span className="brand-text">LearnHub</span>
          </div>
          <p className="footer-desc">
            Empowering the next generation with AI, Robotics, and Memory Skills.
          </p>
          <div className="social-links">
            <a href="#" className="social-link"><Twitter size={20} /></a>
            <a href="#" className="social-link"><Youtube size={20} /></a>
            <a href="#" className="social-link"><Facebook size={20} /></a>
          </div>
        </div>
        
        <div className="footer-col">
          <h4 className="footer-title">Platform</h4>
          <ul className="footer-links">
            <li><a href="/courses">All Courses</a></li>
            <li><a href="/courses?filter=free">Free Courses</a></li>
            <li><a href="/student">Student Dashboard</a></li>
            <li><a href="/teacher">Teacher Portal</a></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4 className="footer-title">Company</h4>
          <ul className="footer-links">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} LearnHub by YourCompany. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
