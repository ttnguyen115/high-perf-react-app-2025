import { useTheme } from '~/contexts/themeContext';

export function useThemeToggle() {
    const { theme, setTheme, actualTheme } = useTheme();

    const toggleTheme = () => {
        if (theme === 'system') {
            // If currently system, switch to opposite of current system theme
            setTheme(actualTheme === 'light' ? 'dark' : 'light');
        } else if (theme === 'light') {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    };

    const cycleTheme = () => {
        if (theme === 'light') {
            setTheme('dark');
        } else if (theme === 'dark') {
            setTheme('system');
        } else {
            setTheme('light');
        }
    };

    return {
        theme,
        actualTheme,
        setTheme,
        toggleTheme,
        cycleTheme,
    };
}
