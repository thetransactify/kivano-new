import  {
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from "react";
import imagesLoaded from "imagesloaded";
import { useLenis } from "@/context/Lenis/LenisContext";
import { useLoader } from "@/context/Loader/LoaderContext";
import useLinkClick from "@/hooks/useLinkClick";
import { useLocation } from "react-router";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import useLenisScrollLock from "@/hooks/useLenisScrollLock";
import Image from "@/components/Image";
import { useCustomRouter } from "./custom-router/CustomRouterContext";

const DISABLE_PAGE_TRANSITION = true;
gsap.registerPlugin(CustomEase);

CustomEase.create("enter", "0.87, 0, 0.13, 1");
CustomEase.create("customEase1", "0.41, 0.1, 0.1, 1");

const animeLogoWrapper = {
    initial: {
        opacity: 0,
        scale: 1.6,
        z: 0,
        clipPath: "inset(0% 0% 100% 0%)",
    },
    enter: {
        opacity: 1,
        scale: 1,
        z: 0,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        ease: "customEase1",
    },
    exit: {
        z: 0,
        opacity: 0,
        duration: 1,
    },
};

const animeLogo = {
    initial: {
        clipPath: "inset(0% 100% 0% 0%)",
    },
    enter: {
        clipPath: "inset(0% 0% 0% 0%)",
    },
};

const animeMask = {
    enter: {
        opacity: 1,
    },
    exit: {
        opacity: 0,
        duration: 1.25,
        ease: "customEase1",
    },
};

const animeContent = {
    initial: {
        opacity: 0,
        willChange: "opacity",
    },
    end: {
        opacity: 1,
        willChange: "opacity",
        duration: 1,
        ease: "power2.out",
    },
};

const PageTransition = () => {
    const { isLoading, setMounted, pageComponentReady, setIsPageTransitionEnd } =
        useLoader();
    const { linkClicked, routingPathname, resetLinkClick } = useLinkClick();
    const { setRoute } = useCustomRouter();
    const { pathname } = useLocation();
    const { lenis, refreshLenis } = useLenis();
    const { setLocked } = useLenisScrollLock();

    const isFirstLoading = useRef(true);

    const bodyRef = useRef(null);
    const mainWrapperRef = useRef(null);
    const containerRef = useRef(null);
    const logoRef = useRef(null);
    const logoWrapperRef = useRef(null);
    const maskRef = useRef(null);
    const loaderProgressRef = useRef(null);

    const onLoadTimelineRef = useRef(null);
    const routeTimelineRef = useRef(null);
    const [tlPaused, setTlPaused] = useState(false);
    const [routeTimelinePaused, setRouteTimelinePaused] = useState(false);
    const [loaderCount, setLoaderCount] = useState(0);

    const resetScroll = useCallback(() => {
        requestAnimationFrame(() => {
            lenis?.scrollTo?.(0, { immediate: true }) ?? window.scrollTo(0, 0);
        });
    }, [lenis]);

    useEffect(() => {
        const mainWrapperEl = document.querySelector(".page-content");
        const bodyEl = document.querySelector("body");
        mainWrapperRef.current = mainWrapperEl;
        bodyRef.current = bodyEl;
    }, []);

    const updateTrasitionStateToDOM = (state) => {
        if (!mainWrapperRef.current || !bodyRef.current) return;

        if (!state) {
            console.log("updateTrasitionStateToDOM: state missing!");
            return;
        }

        if (state === "start") {
            mainWrapperRef.current.setAttribute("data-transform", "auto");
            bodyRef.current.classList.remove("page-transition-end");
        } else if (state === "end") {
            mainWrapperRef.current.setAttribute("data-transform", "none");
            bodyRef.current.classList.add("page-transition-end");
        }
    };

    const setInitialStyles = useCallback(() => {
        if (!containerRef.current || !mainWrapperRef.current) return;

        gsap.set(containerRef.current, {
            autoAlpha: 0,
        });
        gsap.set(maskRef.current, {
            ...animeMask.enter,
        });
        gsap.set(logoRef.current, {
            ...animeLogo.initial,
        });
        gsap.set(logoWrapperRef.current, {
            ...animeLogoWrapper.initial,
        });

        updateTrasitionStateToDOM("start");
    }, []);

    useEffect(() => {
        if (DISABLE_PAGE_TRANSITION) return;
        const mainWrapper = mainWrapperRef?.current;
        const container = containerRef?.current;
        const logo = logoRef?.current;
        const logoWrapper = logoWrapperRef?.current;
        const mask = maskRef?.current;
        const loaderProgress = loaderProgressRef?.current;

        if (
            !container ||
            !mask ||
            !logoWrapper ||
            !logo ||
            !loaderProgress ||
            !mainWrapper
        )
            return;

        const timeLine = gsap.timeline({
            defaults: { duration: 1, ease: "power2.inOut" },
            onStart: () => {
                setLocked(true);
            },
        });

        const vh = window.innerHeight;

        gsap.set(mainWrapper, {
            transformOrigin: `50% ${vh / 2}px`,
        });

        onLoadTimelineRef.current = timeLine;

        const ctx = gsap.context(() => {
            const transitionOnLoad = () => {
                setInitialStyles();

                timeLine
                    .set(
                        mask,
                        {
                            ...animeMask.enter,
                        },
                        0,
                    )
                    .set(
                        container,
                        {
                            autoAlpha: 1,
                        },
                        0,
                    )
                    .to(logoWrapper, {
                        ...animeLogoWrapper.enter,
                    })
                    .addPause("waitTillLoading")
                    .call(() => {
                        setTlPaused(true);
                        resetScroll();
                    })
                    .to(logoWrapper, {
                        ...animeLogoWrapper.exit,
                    })
                    .to(
                        mask,
                        {
                            ...animeMask.exit,
                        },
                        "-=0.4",
                    )
                    .fromTo(
                        mainWrapper,
                        {
                            ...animeContent.initial,
                        },
                        {
                            ...animeContent.end,
                        },
                        "-=1.1",
                    )
                    .call(
                        () => {
                            setMounted(true);
                            isFirstLoading.current = false;
                            setLocked(false);
                        },
                        [],
                        "-=1",
                    )
                    .to(
                        loaderProgress,
                        {
                            autoAlpha: 0,
                            duration: 0.3,
                        },
                        "-=1.1",
                    )
                    .set([container, logoWrapper, logo, loaderProgress], {
                        clearProps: "transform,clip-path,opacity,visibility",
                    })
                    .set(mainWrapper, {
                        clearProps: "opacity,transform,will-change,transform-origin",
                    })
                    .call(
                        () => {
                            setIsPageTransitionEnd(true);
                            refreshLenis();
                        },
                        [],
                        "-=0.8",
                    )
                    .call(() => {
                        updateTrasitionStateToDOM("end");
                    }, []);
            };

            transitionOnLoad();
        });

        return () => {
            ctx.revert();
            timeLine.kill();
        };
    }, [
        resetScroll,
        setMounted,
        setLocked,
        setIsPageTransitionEnd,
        refreshLenis,
        setInitialStyles,
    ]);

    useLayoutEffect(() => {
        if (DISABLE_PAGE_TRANSITION) return;
        if (isFirstLoading.current || !linkClicked) return;
        const mainWrapper = mainWrapperRef?.current;
        const container = containerRef?.current;
        const logo = logoRef?.current;
        const logoWrapper = logoWrapperRef?.current;
        const mask = maskRef?.current;
        const loaderProgress = loaderProgressRef?.current;

        if (
            !container ||
            !mask ||
            !logoWrapper ||
            !logo ||
            !loaderProgress ||
            !mainWrapper
        )
            return;

        const timeLine = gsap.timeline({
            defaults: { duration: 0.4, ease: "power2.out" },
            onStart: () => {
                setLocked(true);
            },
        });

        const vh = window.innerHeight;

        routeTimelineRef.current = timeLine;

        const ctx = gsap.context(() => {
            const transitionPathChange = () => {
                setInitialStyles();
                setLoaderCount(0);

                timeLine
                    .set(
                        mask,
                        {
                            ...animeMask.enter,
                        },
                        0,
                    )
                    .to(container, {
                        autoAlpha: 1,
                        ease: "none",
                    })
                    .to(logoWrapper, {
                        ...animeLogoWrapper.enter,
                    })
                    .set(mainWrapper, {
                        ...animeContent.initial,
                        transformOrigin: `50% ${vh / 2}px`,
                    })
                    .call(() => {
                        if (routingPathname) {
                            setRoute(routingPathname);
                        }
                    })
                    .addPause("waitTillLoading")
                    .call(() => {
                        setRouteTimelinePaused(true);
                        resetScroll();
                    })
                    .to(logoWrapper, {
                        ...animeLogoWrapper.exit,
                    })
                    .to(
                        mask,
                        {
                            ...animeMask.exit,
                        },
                        "-=0.4",
                    )
                    .to(
                        mainWrapper,
                        {
                            ...animeContent.end,
                        },
                        "-=1.1",
                    )
                    .call(
                        () => {
                            setMounted(true);
                            setLocked(false);
                        },
                        [],
                        "-=1",
                    )
                    .to(
                        loaderProgress,
                        {
                            autoAlpha: 0,
                            duration: 0.3,
                        },
                        "-=1.1",
                    )
                    .set([container, logoWrapper, logo, loaderProgress], {
                        clearProps: "transform,clip-path,opacity,visibility",
                    })
                    .set(mainWrapper, {
                        clearProps: "opacity,transform,will-change,transform-origin",
                    })
                    .call(
                        () => {
                            setIsPageTransitionEnd(true);
                            refreshLenis();
                        },
                        [],
                        "-=0.8",
                    )
                    .call(() => {
                        updateTrasitionStateToDOM("end");
                    }, []);
            };

            transitionPathChange();
        }, mainWrapper);

        return () => {
            ctx.revert();
            timeLine.kill();
        };
    }, [
        linkClicked,
        resetScroll,
        routingPathname,
        setMounted,
        setRoute,
        refreshLenis,
        setLocked,
        setIsPageTransitionEnd,
        setInitialStyles,
    ]);

    useEffect(() => {
        if (DISABLE_PAGE_TRANSITION) return;
        const counterProgress = { value: 0 };

        if (isLoading) {
            gsap.to(counterProgress, {
                value: 35,
                duration: 2,
                ease: "power2.out",
                onUpdate: () => {
                    setLoaderCount(Math.floor(counterProgress.value));
                },
            });
        }
    }, [isLoading]);

    const animateLogoProgress = (onComplete) => {
        const progress = { value: 100 };
        const imgLoad = imagesLoaded(document.body);
        const total = imgLoad.images.length;
        let loaded = 0;

        imgLoad.on("progress", () => {
            loaded++;

            const nextValue = 100 - (loaded / total) * 100;

            gsap.to(progress, {
                value: nextValue,
                duration: 1,
                ease: "power2.out",
                overwrite: true,
                onUpdate: () => {
                    gsap.set(logoRef.current, {
                        clipPath: `inset(0% ${progress.value}% 0% 0%)`,
                    });

                    const counterValue = 35 + ((100 - progress.value) / 100) * 65;
                    setLoaderCount(Math.max(35, Math.floor(counterValue)));
                },
            });
        });

        imgLoad.on("always", () => {
            gsap.to(logoRef.current, {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 2,
                ease: "power2.out",
                onComplete,
            });

            imgLoad.off("progress");
            imgLoad.off("always");
        });
    };

    useEffect(() => {
        if (DISABLE_PAGE_TRANSITION) return;
        if (!routeTimelineRef.current) return;
        if (routeTimelinePaused && pageComponentReady) {
            animateLogoProgress(() => {
                routeTimelineRef.current?.play("waitTillLoading");
            });
        }
        routeTimelineRef?.current?.eventCallback("onComplete", () => {
            resetLinkClick();
            setRouteTimelinePaused(false);
        });
    }, [pageComponentReady, routeTimelinePaused, resetLinkClick]);

    useEffect(() => {
        if (DISABLE_PAGE_TRANSITION) return;
        if (!isLoading && tlPaused) {
            animateLogoProgress(() => {
                onLoadTimelineRef.current?.play("waitTillLoading");
            });
        }
    }, [isLoading, tlPaused]);

    useEffect(() => {
        if (DISABLE_PAGE_TRANSITION) return;
        if (isFirstLoading.current) return;
        if (linkClicked) return;

        setRoute(pathname);

        const timeout = setTimeout(() => {
            resetScroll();
            setMounted(true);
            setIsPageTransitionEnd(true);
        }, 100);

        return () => clearTimeout(timeout);
    }, [
        pathname,
        setRoute,
        resetScroll,
        setMounted,
        linkClicked,
        setIsPageTransitionEnd,
    ]);

    const formatCounter = (value) => {
        return String(value).padStart(3, "0");
    };

    useEffect(() => {
        if (!DISABLE_PAGE_TRANSITION) return;
        setRoute(pathname);

        const timeout = setTimeout(() => {
            resetScroll();
            updateTrasitionStateToDOM("end");
            setMounted(true);
            setIsPageTransitionEnd(true);
        }, 200);

        return () => {
            clearTimeout(timeout);
        };
    }, [setMounted, pathname, setRoute, resetScroll, setIsPageTransitionEnd]);

    if (DISABLE_PAGE_TRANSITION) return;

    return (
        <>
            <div
                className="page_loader_container"
                ref={containerRef}
                role="dialog"
                aria-modal="true"
                aria-label="Page loading"
                tabIndex={-1}
            >
                <div className="preloader_overlay" ref={maskRef} aria-hidden="true"></div>

                <div className="preloader_logo_wrapper" ref={logoWrapperRef}>
                    <div className="preloader_logo" ref={logoRef}>
                        <Image src={"/logos/logo.png"} alt="Company logo" priority width={200} height={200} />
                    </div>
                    <div className="preloader_logo inverted" aria-hidden="true">
                        <Image src={"/logos/logo.png"} alt="" priority width={200} height={200} />
                    </div>
                </div>

                <div
                    className="loading_progress"
                    ref={loaderProgressRef}
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    <span className="sr-only">Loading progress</span>
                    <span>{formatCounter(loaderCount)}</span>
                    <span>/</span>
                    <span>100</span>
                </div>
            </div>
            <noscript>Loading...</noscript>
        </>
    );
};

export default PageTransition;
