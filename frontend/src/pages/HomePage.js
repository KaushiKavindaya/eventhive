// frontend/src/pages/HomePage.js
import React, { useState, useEffect } from 'react';
import { getEvents } from '../services/api';
import EventCard from '../components/EventCard';
import './HomePage.css';

const HomePage = () => {
    const [upcomingEvents, setUpcomingEvents] = useState([]);
    const [pastEvents, setPastEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAndProcessEvents = async () => {
            try {
                const response = await getEvents();
                const allEvents = response.data;
                const now = new Date();

                if (!Array.isArray(allEvents)) {
                    throw new Error("API did not return a valid array of events.");
                }

                const upcoming = allEvents.filter(event => new Date(event.event_date) >= now);
                const past = allEvents.filter(event => new Date(event.event_date) < now);

                upcoming.sort((a, b) => new Date(a.event_date) - new Date(b.event_date));
                past.sort((a, b) => new Date(b.event_date) - new Date(a.event_date));
                
                setUpcomingEvents(upcoming);
                setPastEvents(past);
                setError(null);
            } catch (err) {
                console.error("Error fetching events:", err);
                setError("Failed to load events. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchAndProcessEvents();
    }, []);

    const renderEventGrid = (events, emptyMessage) => {
        if (events.length > 0) {
            return (
                <div className="event-grid">
                    {events.map(event => <EventCard key={event.id} event={event} />)}
                </div>
            );
        }
        return <p>{emptyMessage}</p>;
    };

    return (
        <div className="homepage-container">
            {/* Hero Section and other JSX remains the same */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Convenient and Secure Ticket Reservations <span>At your fingertips</span></h1>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Write your email address" />
                        <button>Subscribe</button>
                    </div>
                </div>
                <div className="hero-image">
                    <img src="https://cdn.oneticket.lk/banners/1715833959_Are-you-Ready.jpg" alt="Are you ready?" />
                </div>
            </section>
            
            <section className="events-section">
                <div className="section-header">
                    <h2>Events</h2>
                </div>
                {loading && <p>Loading events...</p>}
                {error && <p className="error-message" style={{color: 'red'}}>{error}</p>}
                {!loading && !error && renderEventGrid(upcomingEvents, "No upcoming events found.")}
            </section>

            <section className="events-section">
                <div className="section-header">
                    <h2>Past events</h2>
                </div>
                {!loading && !error && renderEventGrid(pastEvents, "No past events to show.")}
            </section>
            
            {/* Testimonials and Footer sections... */}
        </div>
    );
};

export default HomePage;