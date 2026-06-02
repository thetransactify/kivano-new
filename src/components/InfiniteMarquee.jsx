import clsx from "clsx";
import { memo, useLayoutEffect, useRef, useState } from "react";

function InfiniteMarquee({
    children,
    speed = 60,
    direction = "left",
    gap = 20,
    ease = 0.04,
    className = "",
}) {
    const containerRef = useRef(null);
    const trackRef = useRef(null);

    const rafRef = useRef(null);
    const resizeObserverRef = useRef(null);

    const posRef = useRef(0);
    const velocityRef = useRef(speed);
    const targetVelocityRef = useRef(speed);
    const blockWidthRef = useRef(0);
    const lastTimeRef = useRef(0);

    const hoverRef = useRef(false);

    const [copies, setCopies] = useState(2);

    useLayoutEffect(() => {
        const container = containerRef.current;
        const track = trackRef.current;

        if (!container || !track) {
            return;
        }

        const measure = () => {
            const firstBlock = track.firstElementChild;

            if (!firstBlock) {
                return;
            }

            const blockWidth = firstBlock.getBoundingClientRect().width + gap;

            if (!blockWidth) {
                return;
            }

            blockWidthRef.current = blockWidth;

            const containerWidth = container.getBoundingClientRect().width;

            const nextCopies = Math.ceil(containerWidth / blockWidth) + 2;

            setCopies((prev) => (prev !== nextCopies ? nextCopies : prev));
        };

        measure();

        resizeObserverRef.current = new ResizeObserver(measure);
        resizeObserverRef.current.observe(container);

        return () => {
            resizeObserverRef.current?.disconnect();
        };
    }, [gap]);

    useLayoutEffect(() => {
        const track = trackRef.current;

        if (!track) {
            return;
        }

        const directionMultiplier = direction === "right" ? 1 : -1;

        const animate = (time) => {
            if (!lastTimeRef.current) {
                lastTimeRef.current = time;
            }

            const delta = (time - lastTimeRef.current) * 0.001;

            lastTimeRef.current = time;

            targetVelocityRef.current = hoverRef.current ? 0 : speed;

            velocityRef.current +=
                (targetVelocityRef.current - velocityRef.current) * ease;

            posRef.current += velocityRef.current * delta * directionMultiplier;

            const width = blockWidthRef.current;

            if (posRef.current <= -width) {
                posRef.current += width;
            } else if (posRef.current >= 0) {
                posRef.current -= width;
            }

            track.style.transform = `translate3d(${posRef.current}px,0,0)`;

            rafRef.current = requestAnimationFrame(animate);
        };

        rafRef.current = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(rafRef.current);
            lastTimeRef.current = 0;
        };
    }, [direction, ease, speed]);

    return (
        <div
            ref={containerRef}
            className={clsx("relative w-full overflow-hidden", className)}
            onMouseEnter={() => {
                hoverRef.current = true;
            }}
            onMouseLeave={() => {
                hoverRef.current = false;
            }}
        >
            <div
                ref={trackRef}
                className="relative flex w-max"
                style={{
                    gap: `${gap}px`,
                    willChange: "transform",
                }}
            >
                {Array.from({ length: copies }, (_, index) => (
                    <div
                        key={index}
                        className="flex shrink-0"
                        style={{ gap: `${gap}px` }}
                    >
                        {children}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default memo(InfiniteMarquee);
