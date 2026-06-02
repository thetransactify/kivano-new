import { useEffect, useRef, useState } from "react";

export const useInView = (
    ref,
    {
        once = false,
        root = null,
        rootMargin = "0px 0px -10% 0px",
        threshold = 0.01,
    } = {},
) => {
    const [inView, setInView] = useState(false);

    const hasBeenInView = useRef(false);
    const inViewRef = useRef(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                const { isIntersecting, boundingClientRect } = entry;

                const isOffScreenHorizontally =
                    boundingClientRect.left < 0 ||
                    boundingClientRect.left > window.innerWidth;

                const isAboveViewport = boundingClientRect.top < 0;

                let nextInView = false;

                if (isIntersecting) {
                    nextInView = true;
                    hasBeenInView.current = true;

                    if (once) {
                        observer.unobserve(element);
                    }
                } else if (isAboveViewport || isOffScreenHorizontally) {
                    nextInView = true;
                } else if (!once || !hasBeenInView.current) {
                    nextInView = false;
                }

                if (inViewRef.current !== nextInView) {
                    inViewRef.current = nextInView;
                    setInView(nextInView);
                }
            },
            {
                root,
                rootMargin,
                threshold,
            },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [ref, once, root, rootMargin, threshold]);

    return inView;
};
