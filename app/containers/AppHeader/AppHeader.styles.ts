import { tv } from 'tailwind-variants';

export const headerStyles = tv({
    base: [
        // Position
        'sticky top-0 z-50',
        // Size
        'w-full',
        // Border
        'border-b',
        // Background
        'bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60',
    ],
});

export const containerStyles = tv({
    base: [
        // Layout
        'container flex items-center justify-between',
        // Size
        'h-14 max-w-screen-2xl',
        // Spacing
        'px-4',
    ],
});

export const leftSectionStyles = tv({
    base: [
        // Layout
        'flex items-center',
        // Spacing
        'gap-6',
    ],
});

export const brandWrapperStyles = tv({
    base: [
        // Layout
        'flex items-center',
        // Spacing
        'gap-2',
    ],
});

export const brandIconStyles = tv({
    base: [
        // Layout
        'flex items-center justify-center',
        // Size
        'h-8 w-8',
        // Border
        'rounded-md',
        // Background
        'bg-primary text-primary-foreground',
        // Text
        'text-sm font-semibold',
    ],
});

export const brandTextStyles = tv({
    base: [
        // Layout
        'hidden sm:inline-block',
        // Text
        'font-semibold',
    ],
});

export const navStyles = tv({
    base: [
        // Layout
        'hidden md:flex items-center',
        // Spacing
        'gap-2',
    ],
});

export const navItemStyles = tv({
    base: [
        // Spacing
        'px-4 py-1.5',
        // Text
        'text-sm font-medium text-muted-foreground',
        // Effects
        'hover:text-foreground',
    ],
    variants: {
        active: {
            true: [
                // Border
                'rounded-md',
                // Background
                'bg-primary',
                // Text
                'text-primary-foreground',
            ],
        },
    },
});

export const rightSectionStyles = tv({
    base: [
        // Layout
        'flex items-center',
        // Spacing
        'gap-3',
    ],
});

export const userMenuStyles = tv({
    base: [
        // Layout
        'flex items-center',
        // Spacing
        'gap-2 px-3 py-1.5',
        // Border
        'rounded-full',
        // Background
        'bg-muted',
    ],
});

export const userAvatarStyles = tv({
    base: [
        // Layout
        'flex items-center justify-center',
        // Size
        'h-6 w-6',
        // Border
        'rounded-full',
        // Background
        'bg-primary/10 text-primary',
        // Text
        'text-xs font-semibold',
    ],
});

export const userNameStyles = tv({
    base: [
        // Layout
        'hidden sm:inline-block',
        // Text
        'text-sm font-medium',
    ],
});
