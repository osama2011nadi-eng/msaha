import React from 'react';

const Card = ({ children, className = '', style = {}, ...props }) => {
    return (
        <div
            className={className}
            style={{
                backgroundColor: 'var(--color-bg-card)',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                ...style
            }}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
