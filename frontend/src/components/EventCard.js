/**
 * EventCard Component
 *
 * A reusable UI component that displays a summary of a single event.
 * It receives event data via props and renders it in a card layout.
 * Includes links to the event's detail page and a conditional status banner.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import './EventCard.css'; // Make sure the corresponding CSS file exists and is styled

const EventCard = ({ event }) => {
    // A guard clause to prevent rendering errors if the event prop is somehow missing.
    if (!event) {
        return null;
    }

    // Format the date and time for better readability.
    const eventDate = new Date(event.event_date).toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
    const eventTime = new Date(event.event_date).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });

    /**
     * Renders a status banner (e.g., 'SOLD OUT', 'POSTPONED') if the event has a status.
     * The CSS class is generated dynamically from the status text.
     */
    const renderStatusBanner = () => {
        if (!event.status) return null;

        // Converts "SOLD OUT" to "sold-out" for the CSS class name.
        const statusClass = event.status.toLowerCase().replace(' ', '-');
        
        return <div className={`status-banner ${statusClass}`}>{event.status}</div>;
    };

    return (
        <div className="event-card">
            <div className="event-image-container">
                <Link to={`/event/${event.id}`}>
                    <img src={event.image_url} alt={event.title} className="event-image" />
                    {renderStatusBanner()}
                </Link>
            </div>

            <div className="event-content">
                {/* Use 'category_name' from our updated API response */}
                <span className="event-category">{event.category_name}</span>
                <h3 className="event-title">
                    <Link to={`/event/${event.id}`}>{event.title}</Link>
                </h3>
                <div className="event-info">
                    <span className="icon">📍</span> {event.venue}
                </div>
                <div className="event-info">
                    <span className="icon">🕒</span> {eventDate} at {eventTime}
                </div>
            </div>

            <div className="event-footer">
                <div className="event-price">
                    <strong>{event.price.toFixed(2)} LKR</strong>
                    <span>Upwards</span>
                </div>
                <Link to={`/event/${event.id}`} className="buy-now-btn">Buy Now</Link>
            </div>
        </div>
    );
};

export default EventCard;