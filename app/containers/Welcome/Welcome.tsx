import { Button } from '~/components/ui/button';

function Welcome() {
    const handleClick = () => console.log('Clicked');

    return (
        <main className="flex items-center justify-center pt-16 pb-4">
            <div className="flex min-h-svh flex-col items-center justify-center">
                <Button onClick={handleClick}>Click me</Button>
            </div>
        </main>
    );
}

export default Welcome;
