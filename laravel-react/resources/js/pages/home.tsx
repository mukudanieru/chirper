import { Button } from "@/components/ui/button";

export default function Home() {
    const handleClick = () => {
        console.log("Hello, World!");
    };

    return (
        <div>
            <h1 className="font-bold">Hello, World!</h1>
            <Button onClick={handleClick}>Click me!</Button>
        </div>
    );
}
