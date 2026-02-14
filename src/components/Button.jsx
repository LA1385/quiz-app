/**
 * Button.jsx - Reusable button component with multiple style variants.
 * Used across all pages for actions like "Get Started", difficulty selection, etc.
 */
import React from 'react';

const Button = ({ children, onClick, variant = 'primary', disabled = false, className = '' }) => {
    // Base styles shared by all button variants
    const baseStyles = 'px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

    // Different visual styles depending on the variant prop
    const variants = {
        primary: 'bg-accent hover:bg-sky-300 glow-btn',
        success: 'bg-success hover:bg-green-300 glow-btn',
        danger: 'bg-danger hover:bg-red-300 glow-btn',
        warning: 'bg-warning text-gray-900 hover:bg-yellow-300 glow-btn',
        outline: 'bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-white',
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
