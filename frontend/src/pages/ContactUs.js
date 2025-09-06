// frontend/src/pages/ContactUs.js
import React, { useState } from 'react';
import './ContactUs.css'; // We'll create this CSS file next

const ContactUs = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // This is where you would handle form submission to a backend.
        // For this demo, we'll just simulate a success message.
        setStatus('Thank you for your message! We will get back to you shortly.');
        setName('');
        setEmail('');
        setMessage('');
    };

    return (
        <div className="contact-us-container">
            <div className="contact-header">
                <h1>Get in Touch</h1>
                <p>We'd love to hear from you. Please fill out the form below or contact us via phone or email.</p>
            </div>
            <div className="contact-body">
                <div className="contact-info">
                    <h3>Contact Information</h3>
                    <p><strong>Address:</strong><br/>3rd Floor, Richmond House,<br/>Nugegoda, Sri Lanka.</p>
                    <p><strong>Email:</strong><br/><a href="mailto:support@eventhive.com">support@eventhive.com</a></p>
                    <p><strong>Phone:</strong><br/><a href="tel:+94760523025">+94 76 052 3025</a></p>
                </div>
                <div className="contact-form-container">
                    <h3>Send us a Message</h3>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Your Message</label>
                            <textarea id="message" rows="6" value={message} onChange={(e) => setMessage(e.target.value)} required></textarea>
                        </div>
                        <button type="submit" className="submit-button">Send Message</button>
                        {status && <p className="status-message">{status}</p>}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;