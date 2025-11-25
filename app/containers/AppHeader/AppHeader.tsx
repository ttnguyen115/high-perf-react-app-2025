import { SettingsIcon } from 'lucide-react';
import { Button } from '~/components/ui/button';

import { ThemeToggle } from '~/components/ui/theme-toggle';

function AppHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="container flex h-14 max-w-screen-2xl items-center justify-between px-4">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-semibold">
                            AD
                        </div>
                        <span className="hidden font-semibold sm:inline-block">Admin</span>
                    </div>

                    <nav className="hidden items-center gap-2 md:flex">
                        <div className="rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground">
                            Products
                        </div>
                        <div className="px-4 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
                            Trash
                        </div>
                    </nav>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-1.5">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
                            A
                        </div>
                        <span className="hidden text-sm font-medium sm:inline-block">Admin User</span>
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
