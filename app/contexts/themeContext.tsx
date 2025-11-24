import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

type ThemeContextType = {
    theme: Theme;
    actualTheme: 'light' | 'dark';
    setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemTheme(): 'light' | 'dark' {
    if (typeof window === 'undefined') return 'light';

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredTheme(): Theme {
    if (typeof window === 'undefined') return 'system';

    return (localStorage.getItem('theme') as Theme) || 'system';
}

function setStoredTheme(theme: Theme): void {
    if (typeof window === 'undefined') return;

    localStorage.setItem('theme', theme);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>('system');
    const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>('light');
    const [isHydrated, setIsHydrated] = useState(false);

    // Initialize theme from localStorage and system preference
    useEffect(() => {
        setTheme(getStoredTheme());
        setSystemTheme(getSystemTheme());
        setIsHydrated(true);
    }, []);

    // Listen for system theme changes
    useEffect(() => {
        if (!isHydrated) return;

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = () => setSystemTheme(getSystemTheme());

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [isHydrated]);

    // Update theme when it changes (only after hydration to prevent conflicts with SSR script)
    useEffect(() => {
        if (!isHydrated) return;

        setStoredTheme(theme);

        const actualTheme = theme === 'system' ? systemTheme : theme;
        const root = window.document.documentElement;

        // Only update if different to prevent unnecessary DOM changes
        if (!root.classList.contains(actualTheme)) {
            root.classList.remove('light', 'dark');
            root.classList.add(actualTheme);
            root.setAttribute('data-theme', actualTheme);
        }
    }, [theme, systemTheme, isHydrated]);

    const actualTheme = theme === 'system' ? systemTheme : theme;

    const value = {
        theme,
        setTheme,
        actualTheme,
    };

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }

    return context;
}
