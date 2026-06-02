import { useRef, useCallback, useLayoutEffect } from "react";

const ClickSpark = ({
    sparkColor = "#fff",
    sparkSize = 10,
    sparkRadius = 15,
    sparkCount = 8,
    duration = 400,
    easing = "ease-out",
    extraScale = 1,
    children,
}) => {
    const canvasRef = useRef(null);

    const sparksRef = useRef([]);

    const animationFrameRef = useRef(null);

    useLayoutEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) return;

        const parent = canvas.parentElement;

        if (!parent) return;

        const resizeCanvas = () => {
            const { width, height } = parent.getBoundingClientRect();

            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
            }
        };

        const resizeObserver = new ResizeObserver(resizeCanvas);

        resizeObserver.observe(parent);

        resizeCanvas();

        return () => {
            resizeObserver.disconnect();
        };
    }, []);

    const easeFunction = useCallback(
        (t) => {
            switch (easing) {
                case "linear":
                    return t;

                case "ease-in":
                    return t * t;

                case "ease-in-out":
                    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

                default:
                    return t * (2 - t);
            }
        },
        [easing],
    );

    const stopAnimation = () => {
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);

            animationFrameRef.current = null;
        }
    };

    const startAnimation = useCallback(() => {
        if (animationFrameRef.current) return;

        const canvas = canvasRef.current;

        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        const draw = (timestamp) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            sparksRef.current = sparksRef.current.filter((spark) => {
                const elapsed = timestamp - spark.startTime;

                if (elapsed >= duration) {
                    return false;
                }

                const progress = elapsed / duration;

                const eased = easeFunction(progress);

                const distance = eased * sparkRadius * extraScale;

                const lineLength = sparkSize * (1 - eased);

                const x1 = spark.x + distance * Math.cos(spark.angle);

                const y1 = spark.y + distance * Math.sin(spark.angle);

                const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);

                const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);

                ctx.strokeStyle = sparkColor;

                ctx.lineWidth = 2;

                ctx.beginPath();

                ctx.moveTo(x1, y1);

                ctx.lineTo(x2, y2);

                ctx.stroke();

                return true;
            });

            if (sparksRef.current.length > 0) {
                animationFrameRef.current = requestAnimationFrame(draw);
            } else {
                stopAnimation();
            }
        };

        animationFrameRef.current = requestAnimationFrame(draw);
    }, [duration, easeFunction, extraScale, sparkColor, sparkRadius, sparkSize]);

    useLayoutEffect(() => {
        return () => {
            stopAnimation();
        };
    }, []);

    const handleClick = (event) => {
        const canvas = canvasRef.current;

        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();

        const x = event.clientX - rect.left;

        const y = event.clientY - rect.top;

        const currentTime = performance.now();

        const sparks = Array.from({ length: sparkCount }, (_, index) => ({
            x,
            y,
            angle: (2 * Math.PI * index) / sparkCount,
            startTime: currentTime,
        }));

        sparksRef.current.push(...sparks);

        startAnimation();
    };

    return (
        <div className="relative w-full h-full" onClick={handleClick}>
            <canvas
                ref={canvasRef}
                className="pointer-events-none absolute top-0 left-0 z-9 block h-full w-full select-none"
            />

            {children}
        </div>
    );
};

export default ClickSpark;
