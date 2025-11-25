import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

type ThemeContextValueType = {
    theme: Theme;
    actualTheme: 'light' | 'dark';
};

type ThemeContextDispatchType = {
    handleChangeTheme: (theme: Theme) => void;
};

const ThemeValueContext = createContext<ThemeContextValueType | undefined>(undefined);

const ThemeDispatchContext = createContext<ThemeContextDispatchType | undefined>(undefined);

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

    const handleChangeTheme = useCallback((theme: Theme) => setTheme(theme), []);

    const value = useMemo(
        () => ({
            theme,
            actualTheme,
        }),
        [theme, actualTheme],
    );

    const dispatches = useMemo(
        () => ({
            handleChangeTheme,
        }),
        [handleChangeTheme],
    );

    return (
        <ThemeValueContext.Provider value={value}>
            <ThemeDispatchContext.Provider value={dispatches}>{children}</ThemeDispatchContext.Provider>
        </ThemeValueContext.Provider>
    );
}

export function useThemeValue() {
    const context = useContext(ThemeValueContext);

    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }

    return context;
}

export function useThemeDispatch() {
    const context = useContext(ThemeDispatchContext);

    if (context === undefined) {
        throw new Error('useThemeDispatch must be used within a ThemeProvider');
    }

    return context;
}
