/**
 * EventHive API Service
 *
 * This module is the single source of truth for all backend API calls.
 * It uses Axios to make HTTP requests to the PHP backend.
 */
import axios from 'axios';

// The base URL of your PHP backend's API folder.
// Ensure your project is located at 'htdocs/eventhive'.
const API_URL = 'http://localhost/eventhive/backend/api';

/**
 * Fetches all events from the server.
 * Corresponds to: GET /api/events
 * @returns {Promise} An Axios promise containing the event data.
 */
export const getEvents = () => {
    return axios.get(`${API_URL}/events`);
};

/**
 * Fetches events filtered by a specific category slug.
 * Corresponds to: GET /api/events?category={slug}
 * @param {string} slug - The URL-friendly slug of the category (e.g., 'musical-indoor').
 * @returns {Promise} An Axios promise containing the filtered event data.
 */
export const getEventsByCategory = (slug) => {
    return axios.get(`${API_URL}/events?category=${slug}`);
};

/**
 * Fetches a single event by its unique ID.
 * Corresponds to: GET /api/events/{id}
 * @param {number|string} id - The ID of the event to fetch.
 * @returns {Promise} An Axios promise containing the detailed event data.
 */
export const getEventById = (id) => {
    return axios.get(`${API_URL}/events/${id}`);
};

// You can add more API functions here as your app grows, for example:
// export const loginUser = (credentials) => {
//     return axios.post(`${API_URL}/login`, credentials);
// };

export const registerUser = (userData) => {
    return axios.post(`${API_URL}/register`, userData);
};

export const loginUser = (credentials) => {
    return axios.post(`${API_URL}/login`, credentials);
};