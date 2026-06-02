import { useEffect, useRef } from "react";

export const SwiperNav = ({ swiperRef }) => {
    const navPrevRef = useRef(null);
    const navNextRef = useRef(null);

    useEffect(() => {
        const swiper = swiperRef.current;
        if (!swiper || !navPrevRef.current || !navNextRef.current) return;

        if (!swiper.params.navigation) {
            swiper.params.navigation = {};
        }

        swiper.params.navigation.prevEl = navPrevRef.current;
        swiper.params.navigation.nextEl = navNextRef.current;

        swiper.navigation?.destroy?.();
        swiper.navigation?.init?.();
        swiper.navigation?.update?.();
    }, [swiperRef]);

    useEffect(() => {
        const handleKey = (e) => {
            if (!swiperRef.current) return;
            if (e.key === "ArrowRight") swiperRef.current.slideNext();
            if (e.key === "ArrowLeft") swiperRef.current.slidePrev();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [swiperRef]);

    return (
        <div className="slide_buttons">
            <button
                type="button"
                ref={navPrevRef}
                className="slide_btn prev"
                aria-label={"Previous slide"}
            >
                <span className="sr-only">Previous slide</span>
            </button>
            <button
                type="button"
                ref={navNextRef}
                className="slide_btn next"
                aria-label={"Next slide"}
            >
                <span className="sr-only">Next slide</span>
            </button>
        </div>
    );
};