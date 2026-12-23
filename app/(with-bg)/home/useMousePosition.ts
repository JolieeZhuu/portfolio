import { useState, useEffect } from "react";

// React hook BTW

export default function useMousePosition() {
    const [mousePosition, setMousePosition] = useState<{ x: number | null, y: number | null }>({ x: null, y: null }); // set x,y positions of cursor

    function updateMousePosition(e: MouseEvent) {
        setMousePosition({ x: e.clientX, y: e.clientY });
    }

    useEffect(() => {
        window.addEventListener("mousemove", updateMousePosition);
        return () => window.removeEventListener("mousemove", updateMousePosition);
    }, []);

    return mousePosition;
};