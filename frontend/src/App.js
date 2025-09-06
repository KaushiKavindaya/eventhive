/**
 * App.js - The Root Component
 *
 * This is the main component that orchestrates the entire application.
 * It sets up the React Router and defines the site's layout and all available routes.
 * Every page in the application will be rendered within the consistent layout defined here.
 */
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

// Import Layout Components (Header and Footer)
import Header from './components/Header';
import Footer from './components/Footer';

// Import all Page Components
import HomePage from './pages/HomePage';
import EventDetailPage from './pages/EventDetailPage';
import CategoryPage from './pages/CategoryPage';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage'; // <-- Import the new sign-up page

// Import global styles for the app layout
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* The Header component appears on every page */}
        <Header />

        {/* The <main> content area dynamically changes based on the URL */}
        <main className="main-content">
          <Routes>
            {/* --- Core Routes --- */}
            
            {/* Route for the homepage */}
            <Route path="/" element={<HomePage />} />
            
            {/* Route for a single event's detail page (uses a dynamic ID) */}
            <Route path="/event/:id" element={<EventDetailPage />} />

            {/* Route for displaying events filtered by category (uses a dynamic slug) */}
            <Route path="/category/:slug" element={<CategoryPage />} />

            {/* --- Static Page Routes --- */}
            
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />

            {/* --- Authentication Routes --- */}
            
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} /> {/* <-- The new route for the sign-up page */}
          </Routes>
        </main>

        {/* The Footer component also appears on every page */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;