import React from 'react';
import './style.css';

const TopNav = () => {
    return (
        <nav className="top-nav">
            <a className="logo" href="/">Logo</a>
            <div className="links">
                <a href="/features">Features</a>
                <a href="#">Support</a>
                <a href="#">Log In</a>
            </div>
        </nav>
    );
}

export default TopNav