import { useThemeDispatch, useThemeValue } from '~/contexts/ThemeContext';

export function useThemeToggle() {
    const { theme, actualTheme } = useThemeValue();
    const { handleChangeTheme } = useThemeDispatch();

    const toggleTheme = () => {
        if (theme === 'system') {
            // If currently system, switch to opposite of current system theme
            handleChangeTheme(actualTheme === 'light' ? 'dark' : 'light');
        } else if (theme === 'light') {
            handleChangeTheme('dark');
        } else {
            handleChangeTheme('light');
        }
    };

    const cycleTheme = () => {
        if (theme === 'light') {
            handleChangeTheme('dark');
        } else if (theme === 'dark') {
            handleChangeTheme('system');
        } else {
            handleChangeTheme('light');
        }
    };

    return {
        theme,
        actualTheme,
        handleChangeTheme,
        toggleTheme,
        cycleTheme,
    };
}
