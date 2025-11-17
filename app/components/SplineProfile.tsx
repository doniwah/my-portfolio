"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

export default function SplineProfile() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hanya block events yang berkaitan dengan zoom
    const preventZoom = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    // Block multi-touch (pinch zoom) secara spesifik
    const preventPinchZoom = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    // Block wheel zoom (Ctrl + scroll)
    const preventWheelZoom = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    // Hanya events yang berkaitan dengan zoom saja
    const zoomEvents = ["wheel", "mousewheel", "DOMMouseScroll", "touchstart", "touchmove", "touchend", "touchcancel", "gesturestart", "gesturechange", "gestureend"];

    // Apply ke document level untuk zoom events saja
    zoomEvents.forEach((event) => {
      document.addEventListener(event, preventZoom, {
        passive: false,
        capture: true,
      });
    });

    // Special handlers untuk wheel dan touch
    document.addEventListener("wheel", preventWheelZoom as EventListener, {
      passive: false,
      capture: true,
    });

    document.addEventListener("touchmove", preventPinchZoom, {
      passive: false,
      capture: true,
    });

    // Setup canvas - hanya block zoom events
    const setupCanvas = () => {
      const canvas = containerRef.current?.querySelector("canvas");
      if (canvas) {
        // Hanya block zoom-related events pada canvas
        zoomEvents.forEach((event) => {
          canvas.addEventListener(event, preventZoom, { passive: false });
        });

        canvas.addEventListener("wheel", preventWheelZoom as EventListener, {
          passive: false,
        });

        canvas.addEventListener("touchmove", preventPinchZoom, {
          passive: false,
        });

        Object.assign(canvas.style, {
          touchAction: "none",
          userSelect: "none",
          WebkitUserSelect: "none",
          MozUserSelect: "none",
          msUserSelect: "none",
          WebkitTouchCallout: "none",
          WebkitTapHighlightColor: "transparent",
        });

        console.log("Canvas zoom blocking activated (cursor interactions preserved)");
        return true;
      }
      return false;
    };

    const interval = setInterval(setupCanvas, 100);
    setTimeout(() => clearInterval(interval), 5000);

    return () => {
      clearInterval(interval);
      zoomEvents.forEach((event) => {
        document.removeEventListener(event, preventZoom, { capture: true });
      });
      document.removeEventListener("wheel", preventWheelZoom as EventListener, {
        capture: true,
      });
      document.removeEventListener("touchmove", preventPinchZoom, {
        capture: true,
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "500px",
        height: "500px",
        background: "transparent",
        overflow: "hidden",
        touchAction: "none",
        userSelect: "none",
        marginTop: "-150px",
        marginLeft: "50px",
      }}>
      <Spline scene="https://prod.spline.design/7uTftZHlYItJfYr8/scene.splinecode" />
    </div>
  );
}
