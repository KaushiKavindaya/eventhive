// frontend/src/pages/EventDetailPage.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getEventById } from '../services/api';
import './EventDetailPage.css';

const EventDetailPage = () => {
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [ticketQuantities, setTicketQuantities] = useState({});
    const { id } = useParams();

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const response = await getEventById(id);
                setEvent(response.data);
                // Initialize ticket quantities to 0 for each ticket type
                const initialQuantities = {};
                if (response.data.ticket_types) {
                    response.data.ticket_types.forEach(tt => {
                        initialQuantities[tt.id] = 0;
                    });
                }
                setTicketQuantities(initialQuantities);
            } catch (err) {
                setError("Could not fetch event details.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleQuantityChange = (ticketTypeId, change) => {
        const currentQuantity = ticketQuantities[ticketTypeId];
        const ticketType = event.ticket_types.find(tt => tt.id === ticketTypeId);
        const maxQuantity = ticketType.quantity;
        
        const newQuantity = currentQuantity + change;

        // Ensure quantity is within valid bounds (0 to max available)
        if (newQuantity >= 0 && newQuantity <= maxQuantity) {
            setTicketQuantities(prev => ({
                ...prev,
                [ticketTypeId]: newQuantity
            }));
        }
    };

    const calculateTotal = () => {
        if (!event || !event.ticket_types) return 0;

        return event.ticket_types.reduce((total, ticketType) => {
            const quantity = ticketQuantities[ticketType.id] || 0;
            return total + (quantity * ticketType.price);
        }, 0);
    };

    if (loading) return <div className="loading-message">Loading event...</div>;
    if (error) return <div className="error-message">{error}</div>;
    if (!event) return <div className="loading-message">Event not found.</div>;

    const eventDate = new Date(event.event_date).toLocaleString('en-US', {
        weekday: 'short', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit'
    });
    const totalAmount = calculateTotal();

    return (
        <div className="event-detail-container">
            <div className="event-detail-grid">
                <div className="event-image-column">
                    <img src={event.image_url} alt={event.title} />
                </div>
                <div className="event-info-column">
                    <h1>{event.title}</h1>
                    <p className="event-date">{eventDate}</p>

                    <div className="info-block">
                        <strong>Organizer</strong>
                        <p>{event.organizer_name}</p>
                    </div>
                    <div className="info-block">
                        <strong>Venue</strong>
                        <p>{event.venue}</p>
                    </div>

                    <div className="ticket-selection-section">
                        <h2>Tickets</h2>
                        {event.ticket_types && event.ticket_types.map(ticketType => (
                            <div key={ticketType.id} className="ticket-type-row">
                                <div className="ticket-info">
                                    <span className="ticket-name">{ticketType.name}</span>
                                    <span className="ticket-price">LKR {parseFloat(ticketType.price).toFixed(2)}</span>
                                </div>
                                {ticketType.quantity > 0 ? (
                                    <div className="quantity-selector">
                                        <button onClick={() => handleQuantityChange(ticketType.id, -1)} disabled={ticketQuantities[ticketType.id] === 0}>-</button>
                                        <span>{ticketQuantities[ticketType.id]}</span>
                                        <button onClick={() => handleQuantityChange(ticketType.id, 1)} disabled={ticketQuantities[ticketType.id] === ticketType.quantity}>+</button>
                                    </div>
                                ) : (
                                    <span className="sold-out">Sold out</span>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="total-amount-section">
                        <span>Total Amount</span>
                        <span className="total-price">LKR {totalAmount.toFixed(2)}</span>
                    </div>

                    <button className="buy-tickets-btn" disabled={totalAmount === 0}>
                        Buy Tickets
                    </button>
                </div>
            </div>

            <div className="terms-section">
                <h3>Event Terms & Conditions</h3>
                <ol>
                    <li>By purchasing a ticket, you agree to the following terms and conditions.</li>
                    <li>Compliance with Laws: All attendees must adhere to the laws of Sri Lanka and respect the code of conduct of the location.</li>
                    <li>Prohibited Items: Attendees are strictly prohibited from carrying any illegal substances or Alcohol onto the event premises.</li>
                    <li>Ticket Requirement: Attendees must carry their ticket (or QR code) at all times during the event.</li>
                    <li>Security Checks: The organizer reserves the right to conduct security checkups at any time.</li>
                    <li>Ticket waiver: As a general rule, all ticket sales are final and non-refundable.</li>
                </ol>
            </div>
        </div>
    );
};

export default EventDetailPage;