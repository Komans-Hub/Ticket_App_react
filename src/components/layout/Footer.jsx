import React from 'react';
import { motion } from "motion/react"
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
     initial={{opacity: 0, y: 50}}
    whileInView={{ opacity: 1, y:0}}
    transition={{ duration: 0.8}}
    viewport={{ once: true}}
     className="footer">
      <div className="container footer-content">
        <motion.div
        initial={{opacity: 0, y: -30}}
        whileInView={{ opacity: 1, y:0}}
        transition={{ duration: 0.6, delay: 0.2}}
        viewport={{ once: true}}
         className="footer-section">
          <h4 className="footer-title">TicketApp</h4>
          <p className="footer-description">
            Streamline your ticket management workflow with our modern,
            intuitive platform.
          </p>
        </motion.div>

        <motion.div
        initial={{opacity: 0, y: -30}}
        whileInView={{ opacity: 1, y:0}}
        transition={{ duration: 0.6, delay: 0.2}}
        viewport={{ once: true}}
         className="footer-section">
          <h4 className="footer-title">Quick Links</h4>
          <ul className="footer-links">
            <li>
              <a href="/" className="footer-link">
                Home
              </a>
            </li>
            <li>
              <a href="/auth/login" className="footer-link">
                Login
              </a>
            </li>
            <li>
              <a href="/auth/signup" className="footer-link">
                Sign Up
              </a>
            </li>
          </ul>
        </motion.div>

        <motion.div
        initial={{opacity: 0, y: -30}}
        whileInView={{ opacity: 1, y:0}}
        transition={{ duration: 0.6, delay: 0.2}}
        viewport={{ once: true}}
         className="footer-section">
          <h4 className="footer-title">Support</h4>
          <ul className="footer-links">
            <li>
              <a href="#" className="footer-link">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Documentation
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Contact Us
              </a>
            </li>
          </ul>
        </motion.div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p className="footer-copyright">
            &copy; {currentYear} Komans-Hub. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
