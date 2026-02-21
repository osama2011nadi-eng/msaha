import React from 'react';
import useSound from '../../hooks/useSound';
import './Button.css';

const Button = ({
    children,
    onClick,
    variant = 'primary',
    type = 'button',
    className = '',
    disabled = false,
    ...props
}) => {
    // Variants: primary, secondary, outline, ghost
    // We'll map these to inline styles or classes. 
    // For simplicity in this non-CSS-module setup (unless configured), 
    // I will use direct style objects + className logic or a simple class string if I setup global utility classes.
    // Actually, let's use a simple CSS file for these components to keep it clean.

    const { playSound } = useSound();

    const baseClass = 'btn';
    const variantClass = `btn-${variant}`;

    const handleClick = (e) => {
        if (!disabled) {
            playSound('click');
        }
        if (onClick) onClick(e);
    };

    return (
        <button
            type={type}
            className={`${baseClass} ${variantClass} ${className}`}
            onClick={handleClick}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
