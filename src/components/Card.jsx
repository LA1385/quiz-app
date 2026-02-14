/**
 * Card.jsx - Glassmorphism container component.
 * Wraps content in a frosted-glass styled card. Used on every page.
 */
import React from 'react';

const Card = ({ children, className = '' }) => {
    return (
        <div className={`glass-card p-8 animate-fade-in ${className}`}>
            {children}
        </div>
    );
};

export default Card;
