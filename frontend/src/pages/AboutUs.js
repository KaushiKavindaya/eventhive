// frontend/src/pages/AboutUs.js
import React from 'react';
import './AboutUs.css'; // We'll create this CSS file next

const AboutUs = () => {
    return (
        <div className="about-us-container">
            <div className="about-hero">
                <h1>About EventHive</h1>
                <p>Your trusted partner for unforgettable event experiences.</p>
            </div>
            <div className="about-content">
                <section className="about-section">
                    <h2>Our Mission</h2>
                    <p>
                        At EventHive, our mission is to seamlessly connect event organizers with their audience. 
                        We believe that attending an event should be simple, secure, and exciting from the moment you 
                        discover it to the moment the curtains close. We are dedicated to providing a robust platform 
                        that empowers organizers and delights attendees.
                    </p>
                </section>
                <section className="about-section">
                    <h2>Our Story</h2>
                    <p>
                        Founded in 2024, EventHive was born from a simple idea: ticketing should be easy. Our founders, a team of passionate
                        developers and event-goers, were tired of clunky interfaces, hidden fees, and unreliable platforms. They set out to build something better—a
                        ticketing solution that is user-friendly, transparent, and built on modern, secure technology.
                    </p>
                </section>
                <section className="about-section values-section">
                    <h2>Our Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <h3>Security First</h3>
                            <p>Your data and transactions are protected with industry-leading security standards.</p>
                        </div>
                        <div className="value-card">
                            <h3>User-Centric Design</h3>
                            <p>We obsess over creating an intuitive and enjoyable experience for everyone.</p>
                        </div>
                        <div className="value-card">
                            <h3>Transparency</h3>
                            <p>No hidden fees. No surprises. We believe in clear and honest pricing.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AboutUs;