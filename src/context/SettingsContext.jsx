import React, { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

export const useSettings = () => {
    return useContext(SettingsContext);
};

export const SettingsProvider = ({ children }) => {
    // --- State Initialization (Lazy Load from Storage) ---
    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('msaha_settings');
        return saved ? JSON.parse(saved) : {
            theme: 'dark', // 'dark' | 'light'
            accentColor: '#e2b714', // Default Gold
            soundEnabled: true,
            language: 'ar'
        };
    });

    // --- Side Effects ---

    // 1. Persist to LocalStorage
    useEffect(() => {
        localStorage.setItem('msaha_settings', JSON.stringify(settings));
    }, [settings]);

    // 2. Apply Theme & Colors
    useEffect(() => {
        // Apply Mode
        document.documentElement.setAttribute('data-theme', settings.theme);

        // Apply Custom Accent Color
        document.documentElement.style.setProperty('--color-accent', settings.accentColor);

        // Calculate darker hover variant (simple dimming)
        // For simplicity, we might just stick to the main accent or use a CSS filter in buttons
        // But let's try to set a rough hover var
        document.documentElement.style.setProperty('--color-accent-hover', settings.accentColor);
        // Note: Proper color manipulation requires hex-to-rgb conversion, 
        // but for now reusing the same color is acceptable or we can add a simple dimmer if needed.

        document.documentElement.style.setProperty('--color-accent-subtle', `${settings.accentColor}1A`); // 10% opacity (Hex alpha)

    }, [settings.theme, settings.accentColor]);

    // 3. Apply Language (Direction)
    useEffect(() => {
        document.documentElement.dir = settings.language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = settings.language;
    }, [settings.language]);

    // --- Actions ---
    const updateSetting = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const toggleTheme = () => {
        setSettings(prev => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
    };

    const toggleSound = () => {
        setSettings(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }));
    };

    const toggleLanguage = () => {
        setSettings(prev => ({ ...prev, language: prev.language === 'ar' ? 'en' : 'ar' }));
    };

    const setAccentColor = (color) => {
        updateSetting('accentColor', color);
    };

    return (
        <SettingsContext.Provider value={{
            settings,
            updateSetting,
            toggleTheme,
            toggleSound,
            toggleLanguage,
            setAccentColor
        }}>
            {children}
        </SettingsContext.Provider>
    );
};
