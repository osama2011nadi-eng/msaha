import React, { useEffect, useRef } from 'react';

const Background = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationFrameId;

        // Configuration
        const blobs = [
            { x: 0, y: 0, r: 0, vx: 0.5, vy: 0.5, color: 'rgba(226, 183, 20, 0.05)' }, // Gold
            { x: 0, y: 0, r: 0, vx: -0.5, vy: 0.3, color: 'rgba(16, 185, 129, 0.05)' }, // Emerald
            { x: 0, y: 0, r: 0, vx: 0.3, vy: -0.5, color: 'rgba(56, 189, 248, 0.05)' }, // Sky
        ];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            // Initialize blobs
            blobs.forEach(blob => {
                blob.x = Math.random() * canvas.width;
                blob.y = Math.random() * canvas.height;
                blob.r = Math.max(canvas.width, canvas.height) * 0.4; // Large soft blobs
            });
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw background base
            // We use CSS for base color, this just adds the moving lights

            blobs.forEach(blob => {
                // Move
                blob.x += blob.vx;
                blob.y += blob.vy;

                // Bounce
                if (blob.x < -blob.r || blob.x > canvas.width + blob.r) blob.vx *= -1;
                if (blob.y < -blob.r || blob.y > canvas.height + blob.r) blob.vy *= -1;

                // Draw
                const gradient = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.r);
                gradient.addColorStop(0, blob.color);
                gradient.addColorStop(1, 'rgba(0,0,0,0)');

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(blob.x, blob.y, blob.r, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        resize();
        animate();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1,
                pointerEvents: 'none',
                background: 'var(--color-bg-primary)' // Fallback / Base
            }}
        />
    );
};

export default Background;
