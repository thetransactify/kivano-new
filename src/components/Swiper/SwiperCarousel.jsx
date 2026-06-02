import React, { useCallback, useEffect, useMemo, useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "swiper/css/effect-coverflow";

import { Swiper, SwiperSlide } from "swiper/react";

import {
    Navigation,
    Autoplay,
    Pagination,
    EffectFade,
    Controller,
    Parallax,
    Thumbs,
    EffectCoverflow,
} from "swiper/modules";

const SWIPER_MODULES = [
    Navigation,
    Autoplay,
    Pagination,
    EffectFade,
    EffectCoverflow,
    Controller,
    Parallax,
    Thumbs,
];

const SwiperCarousel = ({
    slidesPerView = 1,
    spaceBetween = 20,
    speed = 400,
    autoplay = false,
    autoplayDelay = 3000,
    breakpoints = null,
    dynamicBreakpoints = true,
    children,
    navigationBtns,
    showPagination,
    paginationType = "bullets",
    reverseDir = false,
    fadeEffect,
    loop = true,
    parallax = false,
    swiperRef: externalRef,
    ...props
}) => {
    const swiperRef = useRef(null);

    const carouselWrapperRef = useRef(null);
    const navigationWrapperRef = useRef(null);

    const prevButtonRef = useRef(null);
    const nextButtonRef = useRef(null);

    const resizeObserverRef = useRef(null);

    const slideCount = useMemo(() => {
        return React.Children.toArray(children).filter(
            (child) => React.isValidElement(child) && child.type === SwiperSlide,
        ).length;
    }, [children]);

    const adjustedBreakpoints = useMemo(() => {
        if (!breakpoints) return null;

        const updatedBreakpoints = {};

        Object.entries(breakpoints).forEach(([width, config]) => {
            const breakpointSlidesPerView = config.slidesPerView || 1;

            updatedBreakpoints[width] = {
                ...config,
                slidesPerView: Math.min(slideCount, breakpointSlidesPerView),
                loop: loop && slideCount > breakpointSlidesPerView,
            };
        });

        return updatedBreakpoints;
    }, [breakpoints, slideCount, loop]);

    const effectiveSlidesPerView =
        slideCount < slidesPerView ? slideCount : slidesPerView;

    const shouldLoop = loop && slideCount > effectiveSlidesPerView;

    const updateNavigationVisibility = useCallback(() => {
        const swiper = swiperRef.current;

        if (!swiper || !carouselWrapperRef.current) return;

        carouselWrapperRef.current.setAttribute(
            "data-nav-visibility",
            String(!swiper.isLocked),
        );
    }, []);

    const updateNavigationPosition = useCallback(() => {
        const swiper = swiperRef.current;
        const navigationWrapper = navigationWrapperRef.current;

        if (!swiper || !navigationWrapper) return;

        const activeSlide = swiper.slides?.[swiper.activeIndex];

        if (!activeSlide) return;

        const targetElement = activeSlide.querySelector("[data-nav-height]");

        if (!targetElement) {
            navigationWrapper.style.top = "";
            return;
        }

        const { height } = targetElement.getBoundingClientRect();

        const baseTop = parseFloat(navigationWrapper.dataset.originalTop || 0);

        navigationWrapper.style.top = `${baseTop + height / 2}px`;
    }, []);

    const handleSlideChange = useCallback(
        (swiper) => {
            const paginationWrapper = swiper.pagination?.el;

            if (!paginationWrapper) return;

            paginationWrapper.classList.remove("scroll-next", "scroll-prev");

            if (swiper.activeIndex > swiper.previousIndex) {
                paginationWrapper.classList.add("scroll-next");
            } else {
                paginationWrapper.classList.add("scroll-prev");
            }

            updateNavigationPosition();
        },
        [updateNavigationPosition],
    );

    const handleSwiperInit = useCallback(
        (swiper) => {
            swiperRef.current = swiper;

            if (externalRef) {
                externalRef.current = swiper;
            }

            updateNavigationVisibility();
            updateNavigationPosition();
        },
        [externalRef, updateNavigationVisibility, updateNavigationPosition],
    );

    useEffect(() => {
        const swiper = swiperRef.current;

        if (
            !navigationBtns ||
            !swiper ||
            !prevButtonRef.current ||
            !nextButtonRef.current
        ) {
            return;
        }

        if (!swiper.params.navigation) {
            swiper.params.navigation = {};
        }

        swiper.params.navigation.prevEl = prevButtonRef.current;

        swiper.params.navigation.nextEl = nextButtonRef.current;

        swiper.navigation?.destroy?.();
        swiper.navigation?.init?.();
        swiper.navigation?.update?.();
    }, [swiperRef, navigationBtns]);

    useEffect(() => {
        const swiper = swiperRef.current;

        if (!swiper) return;

        const handleSliderMove = () => {
            swiper.el?.setAttribute("data-lenis-prevent", "true");
        };

        const handleTouchEnd = () => {
            swiper.el?.removeAttribute("data-lenis-prevent");
        };

        const handleResize = () => {
            updateNavigationVisibility();
            updateNavigationPosition();
        };

        swiper.on("sliderMove", handleSliderMove);
        swiper.on("touchEnd", handleTouchEnd);

        swiper.on("lock", handleResize);
        swiper.on("unlock", handleResize);
        swiper.on("resize", handleResize);

        const activeSlide = swiper.slides?.[swiper.activeIndex];

        const targetElement = activeSlide?.querySelector("[data-nav-height]");

        if (targetElement) {
            resizeObserverRef.current = new ResizeObserver(() => {
                updateNavigationPosition();
            });

            resizeObserverRef.current.observe(targetElement);
        }

        return () => {
            swiper.off("sliderMove", handleSliderMove);

            swiper.off("touchEnd", handleTouchEnd);

            swiper.off("lock", handleResize);

            swiper.off("unlock", handleResize);

            swiper.off("resize", handleResize);

            resizeObserverRef.current?.disconnect();
        };
    }, [updateNavigationVisibility, updateNavigationPosition]);

    return (
        <div className="carousel-wrapper" ref={carouselWrapperRef}>
            <Swiper
                modules={SWIPER_MODULES}
                parallax={parallax}
                spaceBetween={spaceBetween}
                slidesPerView={slidesPerView}
                speed={speed}
                loop={shouldLoop}
                navigation={false}
                effect={fadeEffect ? "fade" : "slide"}
                fadeEffect={fadeEffect ? { crossFade: true } : undefined}
                breakpoints={dynamicBreakpoints ? adjustedBreakpoints : breakpoints}
                pagination={
                    showPagination
                        ? {
                            clickable: paginationType === "bullets",
                            dynamicBullets: false,
                            type: paginationType,
                        }
                        : false
                }
                autoplay={
                    autoplay
                        ? {
                            delay: autoplayDelay,
                            disableOnInteraction: false,
                            reverseDirection: reverseDir,
                        }
                        : false
                }
                onInit={handleSwiperInit}
                onSlideChange={handleSlideChange}
                {...props}
            >
                {children}
            </Swiper>

            {navigationBtns && (
                <div className="slider_nav_wrapper" ref={navigationWrapperRef}>
                    <div
                        ref={prevButtonRef}
                        className="slide_btn swiper-button-prev"
                        role="button"
                        aria-label="Previous Slide"
                    />

                    <div
                        ref={nextButtonRef}
                        className="slide_btn swiper-button-next"
                        role="button"
                        aria-label="Next Slide"
                    />
                </div>
            )}
        </div>
    );
};

export default SwiperCarousel;
