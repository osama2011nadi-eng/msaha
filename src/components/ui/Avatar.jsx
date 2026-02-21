import React, { useState, useEffect, useRef } from 'react';

const Avatar = ({ mood = 'neutral' }) => {
    const faceRef = useRef(null);
    const [eyePos, setEyePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!faceRef.current) return;
            const rect = faceRef.current.getBoundingClientRect();
            const faceCenterX = rect.left + rect.width / 2;
            const faceCenterY = rect.top + rect.height / 2;

            const dx = e.clientX - faceCenterX;
            const dy = e.clientY - faceCenterY;

            // Limit eye movement range
            const maxMove = 5;
            const angle = Math.atan2(dy, dx);
            const dist = Math.min(Math.hypot(dx, dy) / 20, maxMove);

            setEyePos({
                x: Math.cos(angle) * dist,
                y: Math.sin(angle) * dist
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Styles
    const containerStyle = {
        width: '60px',
        height: '60px',
        borderRadius: '16px', // Soft square
        backgroundColor: 'var(--color-bg-secondary)', // Subtle
        border: '2px solid var(--color-accent)', // Gold border
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        position: 'relative',
        transition: 'transform 0.2s ease',
        cursor: 'pointer'
    };

    const eyeContainerStyle = {
        display: 'flex',
        gap: '14px',
        marginTop: '4px'
    };

    const eyeStyle = {
        width: '8px',
        height: '8px',
        backgroundColor: 'var(--color-text-primary)',
        borderRadius: '50%',
        transform: `translate(${eyePos.x}px, ${eyePos.y}px)`,
        transition: 'transform 0.05s linear' // Snappy eye movement
    };

    // Mouth varies by mood
    const getMouthPath = () => {
        if (mood === 'happy') return "M 18 38 Q 30 46 42 38"; // Smile
        return "M 22 40 Q 30 40 38 40"; // Neutral line
    };

    return (
        <div ref={faceRef} style={containerStyle} className="avatar-face">
            {/* Eyes */}
            <div style={eyeContainerStyle}>
                <div style={eyeStyle} />
                <div style={eyeStyle} />
            </div>

            {/* Mouth (SVG for smooth curve) */}
            <svg width="60" height="60" style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
                <path
                    d={getMouthPath()}
                    stroke="var(--color-text-primary)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    style={{ transition: 'd 0.3s ease' }}
                />
            </svg>
        </div>
    );
};

export default Avatar;
