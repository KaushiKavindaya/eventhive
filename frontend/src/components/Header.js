// frontend/src/components/Header.js
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [isDropdownOpen, setDropdownOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!isMenuOpen);
    const closeMobileMenu = () => setMenuOpen(false);

    return (
        <header className={`site-header ${isMenuOpen ? 'menu-open' : ''}`}>
            <div className="header-container">
                <div className="logo">
                    <Link to="/" onClick={closeMobileMenu}>EventHive</Link>
                </div>

                <div className="nav-wrapper">
                    <nav className="main-nav">
                        <ul>
                            {/* We use NavLink for the active class styling */}
                            <li><NavLink to="/" end>Shop</NavLink></li>
                            <li 
                                className="has-dropdown"
                                onMouseEnter={() => setDropdownOpen(true)}
                                onMouseLeave={() => setDropdownOpen(false)}
                            >
                                <NavLink to="/categories" onClick={(e) => e.preventDefault()}>Category</NavLink>
                                {isDropdownOpen && (
                                    <ul className="category-dropdown">
                                        <li><Link to="/category/musical-indoor" onClick={closeMobileMenu}>Musical Event: Indoor</Link></li>
                                        <li><Link to="/category/musical-outdoor" onClick={closeMobileMenu}>Musical Event: Outdoor</Link></li>
                                        <li><Link to="/category/stage-drama" onClick={closeMobileMenu}>Stage Drama</Link></li>
                                        <li><Link to="/category/food-festivals" onClick={closeMobileMenu}>Food Festivals</Link></li>
                                        <li><Link to="/category/films" onClick={closeMobileMenu}>Films</Link></li>
                                    </ul>
                                )}
                            </li>
                            <li><NavLink to="/about">About Us</NavLink></li>
                            <li><NavLink to="/contact">Contact Us</NavLink></li>
                        </ul>
                    </nav>
                    <div className="header-actions">
                        <Link to="/login" className="login-btn" onClick={closeMobileMenu}>Login</Link>
                    </div>
                </div>
                
                <button className="hamburger-menu" onClick={toggleMenu} aria-label="Toggle menu">
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>
            </div>
        </header>
    );
};

export default Header;