// frontend/src/pages/CategoryPage.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getEventsByCategory } from '../services/api';
import EventCard from '../components/EventCard';
import './HomePage.css'; // We can reuse the homepage grid styles

const CategoryPage = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { slug } = useParams(); // Gets the slug from the URL, e.g., "musical-indoor"

    useEffect(() => {
        const fetchEvents = async () => {
            setLoading(true);
            try {
                const response = await getEventsByCategory(slug);
                setEvents(response.data);
            } catch (err) {
                setError('Failed to load events for this category.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, [slug]); // Re-run this effect whenever the URL slug changes

    const categoryTitle = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    return (
        <div className="events-section" style={{minHeight: '60vh'}}>
            <div className="section-header">
                <h2>Events in: {categoryTitle}</h2>
            </div>
            {loading && <p>Loading events...</p>}
            {error && <p className="error-message" style={{color: 'red'}}>{error}</p>}
            {!loading && !error && (
                events.length > 0 ? (
                    <div className="event-grid">
                        {events.map(event => <EventCard key={event.id} event={event} />)}
                    </div>
                ) : (
                    <p>No events found in this category.</p>
                )
            )}
        </div>
    );
};

export default CategoryPage;