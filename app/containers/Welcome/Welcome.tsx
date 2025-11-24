import { Button } from '~/components/ui/button';
import { ThemeToggle } from '~/components/ui/theme-toggle';

function Welcome() {
    const handleClick = () => console.log('Clicked');

    return (
        <main className="flex items-center justify-center pt-16 pb-4">
            <div className="flex min-h-svh flex-col items-center justify-center gap-8">
                <div className="flex items-center gap-4">
                    <h1 className="text-4xl font-bold text-foreground">Welcome to Your App</h1>
                    <ThemeToggle variant="cycle" />
                </div>

                <div className="flex flex-col items-center gap-4">
                    <p className="text-muted-foreground text-center max-w-md">
                        Your app now supports dark mode! Use the theme toggle above to switch between light, dark, and
                        system themes.
                    </p>
                    <Button
                        onClick={handleClick}
                        className="mt-4"
                    >
                        Click me
                    </Button>
                </div>
            </div>
        </main>
    );
}

export default Welcome;
