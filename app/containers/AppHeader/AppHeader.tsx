import { SettingsIcon } from 'lucide-react';

import { ThemeToggle } from '~/components/ThemeToggle';

import { Button } from '~/components/ui/Button';

import {
    brandIconStyles,
    brandTextStyles,
    brandWrapperStyles,
    containerStyles,
    headerStyles,
    leftSectionStyles,
    navItemStyles,
    navStyles,
    rightSectionStyles,
    userAvatarStyles,
    userMenuStyles,
    userNameStyles,
} from './AppHeader.styles';

function AppNavigation() {
    return (
        <nav className={navStyles()}>
            <div className={navItemStyles({ active: true })}>Products</div>
            <div className={navItemStyles()}>Trash</div>
        </nav>
    );
}

function AppHeader() {
    return (
        <header className={headerStyles()}>
            <div className={containerStyles()}>
                <div className={leftSectionStyles()}>
                    <div className={brandWrapperStyles()}>
                        <div className={brandIconStyles()}>AD</div>
                        <span className={brandTextStyles()}>Admin</span>
                    </div>
                    <AppNavigation />
                </div>
                <div className={rightSectionStyles()}>
                    <div className={userMenuStyles()}>
                        <div className={userAvatarStyles()}>A</div>
                        <span className={userNameStyles()}>Admin User</span>
                    </div>
                    <ThemeToggle variant="cycle" />
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {}}
                        aria-label="Settings"
                        title="Settings"
                    >
                        <SettingsIcon size={24} />
                    </Button>
                </div>
            </div>
        </header>
    );
}

export default AppHeader;
