"use client";

import { useEffect, useState, useRef } from "react";

interface UseCountUpOptions {
    start?: number;
    end: number;
    duration?: number;
    decimals?: number;
    startOnView?: boolean;
}

export function useCountUp({
    start = 0,
    end,
    duration = 2000,
    decimals = 0,
    startOnView = true,
}: UseCountUpOptions) {
    const [count, setCount] = useState(start);
    const [isInView, setIsInView] = useState(!startOnView);
    const ref = useRef<HTMLElement>(null);
    const hasStarted = useRef(false);

    useEffect(() => {
        if (!startOnView) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasStarted.current) {
                    setIsInView(true);
                    hasStarted.current = true;
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [startOnView]);

    useEffect(() => {
        if (!isInView) return;

        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // Easing function - easeOutExpo
            const easeOutExpo = 1 - Math.pow(2, -10 * progress);
            const currentValue = start + (end - start) * easeOutExpo;

            setCount(Number(currentValue.toFixed(decimals)));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
        };
    }, [isInView, start, end, duration, decimals]);

    return { count, ref };
}

export function formatNumber(num: number): string {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + "k";
    }
    return num.toLocaleString();
}
