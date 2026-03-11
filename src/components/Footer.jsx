import React from "react";

const Footer = () => (
  <footer>
    <div className="container">
      <div className="footer-content">
        <div className="footer-text">
          <p>&copy; 2025 Sayandeep Roy. All rights reserved.</p>
          <p>Made with <i className="fas fa-heart"></i> and lots of coffee</p>
        </div>
        <div className="footer-social">
          <a href="https://github.com/sayandeeproy" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://linkedin.com/in/sayandeeproy" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="https://twitter.com/sayandeeproy" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="mailto:sayandeep.roy@email.com">
            <i className="fas fa-envelope"></i>
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;