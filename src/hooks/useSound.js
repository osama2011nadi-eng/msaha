import { useCallback } from 'react';
import { useSettings } from '../context/SettingsContext';

const useSound = () => {
    const { settings } = useSettings();

    const playSound = useCallback((type = 'click') => {
        // Global Mute Check
        if (!settings?.soundEnabled) return;

        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;

            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            const now = ctx.currentTime;

            if (type === 'click') {
                // Soft "Pop" or "Tick"
                osc.type = 'sine';
                osc.frequency.setValueAtTime(600, now);
                osc.frequency.exponentialRampToValueAtTime(300, now + 0.1);

                gain.gain.setValueAtTime(0.05, now); // Quiet
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

                osc.start(now);
                osc.stop(now + 0.1);
            } else if (type === 'success') {
                // Gentle Major Chord Arpeggio
                const notes = [440, 554.37, 659.25]; // A4, C#5, E5 (A Major)

                notes.forEach((freq, i) => {
                    const oscClone = ctx.createOscillator();
                    const gainClone = ctx.createGain();

                    oscClone.connect(gainClone);
                    gainClone.connect(ctx.destination);

                    oscClone.type = 'sine';
                    oscClone.frequency.setValueAtTime(freq, now + i * 0.1);

                    gainClone.gain.setValueAtTime(0.1, now + i * 0.1);
                    gainClone.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 1.5);

                    oscClone.start(now + i * 0.1);
                    oscClone.stop(now + i * 0.1 + 1.5);
                });
            } else if (type === 'hover') {
                // Subtle high tick
                osc.type = 'sine';
                osc.frequency.setValueAtTime(800, now);

                gain.gain.setValueAtTime(0.02, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

                osc.start(now);
                osc.stop(now + 0.05);
            }

        } catch (e) {
            console.error("Audio error", e);
        }
    }, [settings?.soundEnabled]);

    return { playSound };
};

export default useSound;
