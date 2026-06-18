import { useEffect, useRef, useState } from "react";

export function ResizeObserverDemo() {
  const containerRef =
    useRef<HTMLDivElement | null>(null);

  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const element = containerRef.current;

    if (!element) {
      return;
    }

    const observer = new ResizeObserver(
      (entries) => {
        const entry = entries[0];

        setSize({
          width: Math.round(
            entry.contentRect.width
          ),
          height: Math.round(
            entry.contentRect.height
          ),
        });
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div>
      <h2>Resize Observer Demo</h2>

      <div
        ref={containerRef}
        style={{
          resize: "both",
          overflow: "auto",
          width: "300px",
          height: "200px",
          border: "2px solid black",
          padding: "10px",
        }}
      >
        Drag the bottom-right corner
      </div>

      <p>
        Size: {size.width} × {size.height}
      </p>
    </div>
  );
}