import React from 'react';

import { Slot } from '@radix-ui/react-slot';

import { cva, type VariantProps } from 'class-variance-authority';

import type { AsChildProps } from '~/types/AsChildProps';
import cn from '~/utils/cn';

const buttonVariants = cva(
    cn(
        // Size
        'h-9 w-full min-w-0',
        // Layout
        'inline-flex items-center justify-center gap-2',
        // Spacing
        'px-4 py-2',
        // Border
        'border border-transparent outline-none rounded-md',
        // Background
        'bg-primary text-primary-foreground dark:bg-primary/80',
        // Text
        'text-sm font-medium whitespace-nowrap selection:bg-primary selection:text-primary-foreground',
        // Effects
        'transition-all shadow-xs hover:bg-primary/90',
        // Others
        'disabled:pointer-events-none disabled:opacity-50',
        "shrink-0 [&_svg]:shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
        'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
    ),
    {
        variants: {
            variant: {
                default: cn(
                    // Background & Text
                    'bg-primary text-primary-foreground',
                    // Effects
                    'hover:bg-primary/90',
                ),
                destructive: cn(
                    // Background & Text
                    'bg-destructive text-white dark:bg-destructive/60',
                    // Effects
                    'hover:bg-destructive/90',
                    'focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40',
                ),
                outline: cn(
                    // Border & Background
                    'border bg-background dark:bg-input/30 dark:border-input',
                    // Effects
                    'shadow-xs hover:bg-accent hover:text-accent-foreground dark:hover:bg-input/50',
                ),
                secondary: cn(
                    // Background & Text
                    'bg-secondary text-secondary-foreground',
                    // Effects
                    'hover:bg-secondary/80',
                ),
                ghost: cn(
                    // Effects
                    'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
                ),
                link: cn(
                    // Text
                    'text-primary underline-offset-4',
                    // Effects
                    'hover:underline',
                ),
            },
            size: {
                default: cn(
                    // Size
                    'h-9',
                    // Spacing
                    'px-4 py-2 has-[>svg]:px-3',
                ),
                sm: cn(
                    // Size
                    'h-8',
                    // Border
                    'rounded-md',
                    // Spacing
                    'gap-1.5 px-3 has-[>svg]:px-2.5',
                ),
                lg: cn(
                    // Size
                    'h-10',
                    // Border
                    'rounded-md',
                    // Spacing
                    'px-6 has-[>svg]:px-4',
                ),
                icon: cn(
                    // Size
                    'size-9',
                ),
                'icon-sm': cn(
                    // Size
                    'size-8',
                ),
                'icon-lg': cn(
                    // Size
                    'size-10',
                ),
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);

type ButtonVariants = VariantProps<typeof buttonVariants>;

interface ButtonProps extends React.ComponentProps<'button'>, ButtonVariants, AsChildProps {}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
    const Comp = asChild ? Slot : 'button';

    return (
        <Comp
            data-slot="button"
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Button, buttonVariants };
