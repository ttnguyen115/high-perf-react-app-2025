import { useTheme } from '~/contexts/themeContext';

/**
 * Hook to get theme-aware class names
 */
export function useThemeClass() {
    const { actualTheme } = useTheme();

    return {
        isDark: actualTheme === 'dark',
        isLight: actualTheme === 'light',
        themeClass: actualTheme,
    };
}

/**
 * Utility to conditionally apply classes based on theme
 */
export function themeClasses(lightClasses: string, darkClasses: string) {
    const { actualTheme } = useTheme();
    return actualTheme === 'dark' ? darkClasses : lightClasses;
}
