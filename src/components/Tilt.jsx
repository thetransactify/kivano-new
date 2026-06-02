import gsap from "gsap";
import { useEffect, useRef, useCallback } from "react";

export default function Tilt({
    maxTiltDegrees = 15,
    hoverScale = 1.05,
    perspectiveDepth = 900,
    lerpSpeed = 0.1,
    parallaxStrength = 14,
    returnEase = "elastic.out(1, 0.5)",
    className = "",
    style = {},
    children,
}) {
    const wrapperRef = useRef(null);

    const tilt = useRef({
        active: false,
        animFrameId: null,
        cardBounds: null,
        rotateX: 0,
        rotateY: 0,
        targetRotateX: 0,
        targetRotateY: 0,
    });

    const lerp = (start, end, t) => start + (end - start) * t;

    const getParallaxChildren = useCallback(
        () =>
            Array.from(wrapperRef.current?.querySelectorAll("[data-tilt-z]") ?? []),
        [],
    );

    const animationLoop = useCallback(() => {
        const t = tilt.current;
        if (!t.active) return;

        t.rotateX = lerp(t.rotateX, t.targetRotateX, lerpSpeed);
        t.rotateY = lerp(t.rotateY, t.targetRotateY, lerpSpeed);

        const EPS = 0.01;
        if (!t.active && Math.abs(t.rotateX) < EPS && Math.abs(t.rotateY) < EPS) {
            cancelAnimationFrame(t.animFrameId);
            return;
        }

        gsap.set(wrapperRef.current, {
            rotateX: t.rotateX,
            rotateY: t.rotateY,
            transformPerspective: perspectiveDepth,
            willChange: "transform",
        });

        const shiftX = (t.rotateY / maxTiltDegrees) * parallaxStrength;
        const shiftY = (-t.rotateX / maxTiltDegrees) * parallaxStrength;

        getParallaxChildren().forEach((el) => {
            const zDepth = parseFloat(el.dataset.tiltZ) || 0;
            const depthFactor = zDepth / 40;
            gsap.set(el, {
                x: shiftX * depthFactor,
                y: shiftY * depthFactor,
                translateZ: zDepth,
                willChange: "transform",
            });
        });

        t.animFrameId = requestAnimationFrame(animationLoop);
    }, [
        lerpSpeed,
        perspectiveDepth,
        maxTiltDegrees,
        parallaxStrength,
        getParallaxChildren,
    ]);

    const onMouseEnter = useCallback(() => {
        const t = tilt.current;
        if (!wrapperRef.current) return;
        t.cardBounds = wrapperRef.current.getBoundingClientRect();
        t.active = true;

        gsap.to(wrapperRef.current, {
            scale: hoverScale,
            duration: 0.5,
            ease: "power2.out",
        });

        cancelAnimationFrame(t.animFrameId);
        t.animFrameId = requestAnimationFrame(animationLoop);
    }, [hoverScale, animationLoop]);


    const onMouseMove = useCallback((e) => {
        const t = tilt.current;
        if (!wrapperRef.current) return;

        // t.cardBounds = wrapperRef.current.getBoundingClientRect();

        if (Date.now() - (t.lastBoundsUpdate ?? 0) > 200) {
            t.cardBounds = wrapperRef.current.getBoundingClientRect();
            t.lastBoundsUpdate = Date.now();
        }

        const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

        const cursorX = clamp(
            ((e.clientX - t.cardBounds.left) / t.cardBounds.width) * 2 - 1, -1, 1
        );
        const cursorY = clamp(
            ((e.clientY - t.cardBounds.top) / t.cardBounds.height) * 2 - 1, -1, 1
        );

        t.targetRotateX = cursorY * maxTiltDegrees;
        t.targetRotateY = -cursorX * maxTiltDegrees;
    }, [maxTiltDegrees]);


    const onMouseLeave = useCallback(() => {
        const t = tilt.current;
        t.active = false;
        cancelAnimationFrame(t.animFrameId);

        t.rotateX = 0;
        t.rotateY = 0;
        t.targetRotateX = 0;
        t.targetRotateY = 0;

        gsap.to(wrapperRef.current, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.8,
            ease: returnEase,
        });

        getParallaxChildren().forEach((el) => {
            gsap.to(el, {
                x: 0,
                y: 0,
                translateZ: 0,
                duration: 0.7,
                ease: "power3.out",
            });
        });
    }, [returnEase, getParallaxChildren]);

    useEffect(() => () => cancelAnimationFrame(tilt.current.animFrameId), []);

    return (
        <div
            ref={wrapperRef}
            className={className}
            style={{
                position: "relative",
                display: "inline-block",
                transformStyle: "preserve-3d",
                willChange: "transform",
                ...style,
            }}
            onMouseEnter={onMouseEnter}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
        >
            {children}
        </div>
    );
}
