import React from 'react';

/**
 * ProgressArrow - 6-Level Visual Progress Indicator
 * Shows user's journey from S6 (worst) to S1 (best) using cute emojis
 * Progress increases as tasks are completed
 */
const ProgressArrow = ({ completedTasks = 0, totalTasks = 7 }) => {
    // 6 Levels: 0-6 based on progress percentage
    const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    // Calculate current level (0-5 maps to levels 1-6)
    const currentLevel = Math.min(5, Math.floor(progressPercentage / 16.67)); // ~16.67% per level

    // Levels with emojis (from worst S6 to best S1)
    const levels = [
        { emoji: '😔', label: 'ضغط شديد', color: '#ef4444' },      // S6 - Worst
        { emoji: '😟', label: 'إرهاق', color: '#f97316' },         // S5
        { emoji: '😐', label: 'تحسن بطيء', color: '#eab308' },     // S4
        { emoji: '🙂', label: 'استقرار', color: '#84cc16' },       // S3
        { emoji: '😊', label: 'نشاط', color: '#22c55e' },          // S2
        { emoji: '🌟', label: 'ازدهار', color: '#8b7af0' },        // S1 - Best
    ];

    const arrowHeight = 300; // Total height of the arrow in pixels
    const levelHeight = arrowHeight / 6;

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '1.5rem',
            background: 'var(--color-bg-card)',
            borderRadius: '16px',
            border: '1px solid var(--color-bg-secondary)'
        }}>
            <h3 style={{
                marginBottom: '1rem',
                fontSize: '1rem',
                color: 'var(--color-text-secondary)',
                fontWeight: '500'
            }}>
                رحلتك نحو الأفضل
            </h3>

            {/* Arrow Container */}
            <div style={{
                position: 'relative',
                width: '80px',
                height: `${arrowHeight}px`,
                display: 'flex',
                flexDirection: 'column-reverse', // Start from bottom
            }}>
                {/* Background Track */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '12px',
                    height: '100%',
                    background: 'var(--color-bg-secondary)',
                    borderRadius: '6px'
                }} />

                {/* Progress Fill */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '12px',
                    height: `${((currentLevel + 1) / 6) * 100}%`,
                    background: `linear-gradient(to top, ${levels[0].color}, ${levels[currentLevel].color})`,
                    borderRadius: '6px',
                    transition: 'height 0.5s ease-out'
                }} />

                {/* Level Markers */}
                {levels.map((level, idx) => {
                    const isReached = idx <= currentLevel;
                    const isCurrent = idx === currentLevel;

                    return (
                        <div
                            key={idx}
                            style={{
                                position: 'absolute',
                                bottom: `${(idx / 6) * 100}%`,
                                left: idx % 2 === 0 ? '-60px' : 'auto',
                                right: idx % 2 === 1 ? '-60px' : 'auto',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                flexDirection: idx % 2 === 0 ? 'row' : 'row-reverse',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {/* Emoji Circle */}
                            <div style={{
                                width: isCurrent ? '48px' : '36px',
                                height: isCurrent ? '48px' : '36px',
                                borderRadius: '50%',
                                background: isReached ? level.color : 'var(--color-bg-secondary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: isCurrent ? '1.5rem' : '1.1rem',
                                opacity: isReached ? 1 : 0.4,
                                boxShadow: isCurrent ? `0 0 20px ${level.color}50` : 'none',
                                transition: 'all 0.3s ease',
                                border: isCurrent ? `3px solid ${level.color}` : 'none'
                            }}>
                                {level.emoji}
                            </div>

                            {/* Label (only show for current) */}
                            {isCurrent && (
                                <span style={{
                                    fontSize: '0.8rem',
                                    color: level.color,
                                    fontWeight: '600',
                                    whiteSpace: 'nowrap'
                                }}>
                                    {level.label}
                                </span>
                            )}
                        </div>
                    );
                })}

                {/* Arrow Head at Top */}
                <div style={{
                    position: 'absolute',
                    top: '-15px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 0,
                    height: 0,
                    borderLeft: '15px solid transparent',
                    borderRight: '15px solid transparent',
                    borderBottom: `20px solid ${currentLevel >= 5 ? levels[5].color : 'var(--color-bg-secondary)'}`,
                    transition: 'border-color 0.3s ease'
                }} />
            </div>

            {/* Progress Text */}
            <div style={{
                marginTop: '1.5rem',
                textAlign: 'center'
            }}>
                <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--color-text-secondary)'
                }}>
                    أكملت <span style={{ color: 'var(--color-accent)', fontWeight: '700' }}>{completedTasks}</span> من {totalTasks} مهام
                </p>
            </div>
        </div>
    );
};

export default ProgressArrow;
