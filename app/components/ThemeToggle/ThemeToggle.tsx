import { useMemo } from 'react';

import { MonitorCogIcon, MoonIcon, SunIcon } from 'lucide-react';

import { Button } from '../ui/Button';

import { useThemeToggle } from '~/hooks/useThemeToggle';

type ThemeToggleProps = {
    variant?: 'toggle' | 'cycle';
    size?: 'default' | 'sm' | 'lg' | 'icon';
    className?: string;
};

export function ThemeToggle({ variant = 'toggle', size = 'icon', className }: ThemeToggleProps) {
    const { theme, actualTheme, toggleTheme, cycleTheme } = useThemeToggle();

    const handleClick = variant === 'cycle' ? cycleTheme : toggleTheme;

    const icon = useMemo(() => {
        if (variant === 'cycle') {
            if (theme === 'light') return <SunIcon size={24} />;
            if (theme === 'dark') return <MoonIcon size={24} />;
            return <MonitorCogIcon size={24} />;
        }

        return actualTheme === 'light' ? <MoonIcon size={24} /> : <SunIcon size={24} />;
    }, [variant, theme, actualTheme]);

    const label = useMemo(() => {
        if (variant === 'cycle') {
            if (theme === 'light') return 'Light mode (click to switch to dark)';
            if (theme === 'dark') return 'Dark mode (click to switch to system)';
            return 'System mode (click to switch to light)';
        }

        return actualTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
    }, [variant, theme, actualTheme]);

    return (
        <Button
            variant="ghost"
            size={size}
            onClick={handleClick}
            className={className}
            aria-label={label}
            title={label}
        >
            {icon}
        </Button>
    );
}
