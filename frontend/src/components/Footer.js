// frontend/src/components/Footer.js
import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="footer-content">
                <div className="footer-about">
                    <h3>EventHive</h3>
                    <p>EventHive—Sri Lanka's trusted ticket marketplace—offers a secure, ISO-27001-certified platform for all event types, powered by a secure payment gateway.</p>
                </div>
                <div className="footer-links">
                    <h4>Links</h4>
                    <ul>
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/contact">Contact Us</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                    </ul>
                </div>
                <div className="footer-contact">
                    <h4>Contact us</h4>
                    <p>3rd Floor, Richmond House,<br/>Nugegoda, Sri Lanka.</p>
                    <p>+94 76 052 3025</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2025 Copyright by EventHive. All rights reserved.</p>
                <div className="social-icons">
                    <a href="#">f</a>
                    <a href="#">i</a>
                    <a href="#">w</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;