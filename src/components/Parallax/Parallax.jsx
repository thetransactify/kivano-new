import {
    cloneElement,
    useCallback,
    useLayoutEffect,
    useRef,
} from "react";
import { mergeRefs } from "@/utils/mergeRefs";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const getCSSVariableValue = (
    element,
    variableName,
    fallback = 0,
) => {
    const value = getComputedStyle(element)
        .getPropertyValue(variableName)
        .trim();

    return Number(value || fallback);
};

const Parallax = ({
    children,
    parentClassName = "",
    className = "",
}) => {
    const internalRef = useRef(null);
    const refreshFrameRef = useRef(null);
    const tweenRef = useRef(null);

    const createParallaxAnimation = useCallback(() => {
        const element = internalRef.current;

        if (!element) return null;

        const triggerElement = parentClassName
            ? element.closest(parentClassName)
            : element.parentElement;

        if (!triggerElement) return null;

        const initialY = getCSSVariableValue(
            element,
            "--parallax-initial-y",
        );

        const yOffset = getCSSVariableValue(
            element,
            "--parallax-y-offset",
        );

        tweenRef.current?.scrollTrigger?.kill();
        tweenRef.current?.kill();

        gsap.set(element, {
            clearProps: "transform",
        });

        tweenRef.current = gsap.fromTo(
            element,
            {
                y: initialY,
            },
            {
                y: yOffset,
                ease: "none",
                scrollTrigger: {
                    trigger: triggerElement,
                    start: `top+=${initialY} bottom+=${initialY}`,
                    end: "bottom top",
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            },
        );

        return triggerElement;
    }, [parentClassName]);

    useLayoutEffect(() => {
        const element = internalRef.current;

        if (!element) return;

        const triggerElement = parentClassName
            ? element.closest(parentClassName)
            : element.parentElement;

        if (!triggerElement) return;

        const context = gsap.context(() => {
            createParallaxAnimation();
        });

        const handleRefresh = () => {
            cancelAnimationFrame(refreshFrameRef.current);

            refreshFrameRef.current = requestAnimationFrame(() => {
                createParallaxAnimation();
            });
        };

        const observer = new ResizeObserver(handleRefresh);

        observer.observe(triggerElement);

        window.addEventListener("resize", handleRefresh);

        return () => {
            observer.disconnect();

            window.removeEventListener(
                "resize",
                handleRefresh,
            );

            cancelAnimationFrame(refreshFrameRef.current);

            tweenRef.current?.scrollTrigger?.kill();
            tweenRef.current?.kill();

            context.revert();
        };
    }, [createParallaxAnimation, parentClassName]);

    return cloneElement(children, {
        ref: mergeRefs(internalRef, children.ref),
        className: `${children.props.className || ""} ${className}`,
        style: {
            willChange: "transform",
            ...(children.props.style || {}),
        },
    });
};

export default Parallax;