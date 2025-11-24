import { useMemo } from 'react';
import { MoonIcon, SunIcon, SystemIcon } from '../svgs';
import { Button } from './button';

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
            if (theme === 'light') return <SunIcon />;
            if (theme === 'dark') return <MoonIcon />;
            return <SystemIcon />;
        }

        return actualTheme === 'light' ? <MoonIcon /> : <SunIcon />;
    }, []);

    const label = useMemo(() => {
        if (variant === 'cycle') {
            if (theme === 'light') return 'Light mode (click to switch to dark)';
            if (theme === 'dark') return 'Dark mode (click to switch to system)';
            return 'System mode (click to switch to light)';
        }

        return actualTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
    }, []);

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
