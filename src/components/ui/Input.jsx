import React from 'react';
import './Input.css';

const Input = ({ label, error, type = 'text', ...props }) => {
    return (
        <div className="input-field">
            {label && <label className="input-label">{label}</label>}
            <input
                className={`input-element ${error ? 'input-error' : ''}`}
                type={type}
                {...props}
            />
            {error && <span className="input-error-msg">{error}</span>}
        </div>
    );
};

export const TextArea = ({ label, error, ...props }) => {
    return (
        <div className="input-field">
            {label && <label className="input-label">{label}</label>}
            <textarea
                className={`input-element textarea-element ${error ? 'input-error' : ''}`}
                {...props}
            />
            {error && <span className="input-error-msg">{error}</span>}
        </div>
    );
};

export default Input;
