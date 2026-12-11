import { Button } from "@/components/ui/button";

export default function Home() {
    const handleClick = () => {
        console.log("Hello, World!");
    };

    return (
        <div>
            <h1 className="font-bold">Hello, World!</h1>

            <div className="flex gap-2">
                <Button onClick={handleClick}>
                    Click me, I am the primary!
                </Button>
                <Button variant="outline" onClick={handleClick}>
                    Outline!
                </Button>
                <Button variant="secondary" onClick={handleClick}>
                    Secondary!
                </Button>
            </div>
        </div>
    );
}
