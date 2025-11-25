import { type ComponentProps } from 'react';

import { Slot } from '@radix-ui/react-slot';

import { type VariantProps } from 'tailwind-variants';

import { type AsChildProps } from '~/types/AsChildProps';

import buttonStyles from './Button.styles';

type ButtonVariants = VariantProps<typeof buttonStyles>;

interface ButtonProps extends ComponentProps<'button'>, AsChildProps {
    variant?: ButtonVariants['variant'];
    size?: ButtonVariants['size'];
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
    const Comp = asChild ? Slot : 'button';

    const buttonClasses = buttonStyles({ variant, size, className });

    return (
        <Comp
            data-slot="button"
            className={buttonClasses}
            {...props}
        />
    );
}

export { Button };
