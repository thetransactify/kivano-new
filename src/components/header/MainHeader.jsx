import {
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from "react";
import "./styles.scss";
import clsx from "clsx";
import gsap from "gsap";
import MenuItem from "./MenuItem";
import Image from "../Image";
import { closeBars, menuBars } from "./icons";
import { CustomEase } from "gsap/CustomEase";
import useLenisScrollLock from "@/hooks/useLenisScrollLock";
import { useLenis } from "@/context/Lenis/LenisContext";
import TransitionLink from "../TransitionLink";
import { useLocation } from "react-router";

gsap.registerPlugin(CustomEase);

const menuItems = [
    { label: "Home", link: "/" },
    { label: "About Us", link: "/about-us" },
    { label: "Our Products", link: "/products" },
    { label: "Contact Us", link: "/contact-us" },
];

CustomEase.create("smoothReveal", "0.16, 1, 0.3, 1");
CustomEase.create("itemShow", "0.16, 1, 0.3, 1");
CustomEase.create("itemHide", "0.65, 0, 0.35, 1");

const MainHeader = ({ isTransparent }) => {
    const { pathname } = useLocation();
    const { refreshLenis } = useLenis();
    const { setLocked } = useLenisScrollLock();
    const panelRef = useRef(null);
    const menuRef = useRef(null);
    const overlayRef = useRef(null);
    const timelineRef = useRef(null);

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [isSticky, setIsSticky] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const headerRef = useRef(null);
    const lastScrollTop = useRef(0);
    const headerHeight = useRef(0);

    const closeMenu = useCallback(() => {
        setIsMenuOpen(false);
    }, []);

    const toggleMenu = useCallback(() => {
        setIsMenuOpen((prev) => !prev);
    }, []);

    useEffect(() => {
        const panel = panelRef.current;
        const menuItems = menuRef.current?.querySelectorAll(".menu_item");
        const overlay = overlayRef.current;

        if (!panel || !overlay || !menuItems?.length) {
            return;
        }

        gsap.set(overlay, {
            autoAlpha: 0,
            pointerEvents: "none",
        });

        gsap.set(panel, {
            clipPath: "inset(0 0 100% 0 round 0rem)",
            pointerEvents: "none",
        });

        gsap.set(menuItems, {
            y: "1.5em",
            rotate: 6,
            opacity: 0,
            transformOrigin: "left center",
        });

        const timeline = gsap.timeline({
            paused: true,
        });

        timeline
            .to(
                overlay,
                {
                    autoAlpha: 1,
                    pointerEvents: "auto",
                    duration: 0.5,
                    ease: "smoothReveal",
                },
                0,
            )
            .to(
                panel,
                {
                    clipPath: "inset(0 0 0% 0 round 0rem)",
                    pointerEvents: "auto",
                    duration: 1,
                    ease: "smoothReveal",
                },
                0,
            )
            .to(
                menuItems,
                {
                    y: 0,
                    rotate: 0,
                    opacity: 1,
                    stagger: 0.08,
                    duration: 1,
                    ease: "itemShow",
                },
                "-=1",
            );

        timelineRef.current = timeline;

        return () => {
            timeline.kill();
        };
    }, []);

    useEffect(() => {
        const header = headerRef.current;
        if (!timelineRef.current || !header) {
            return;
        }

        if (isMenuOpen) {
            setLocked(true);
            header.setAttribute("data-lenis-prevent", "true");
            timelineRef.current.timeScale(1).play();
        } else {
            timelineRef.current.timeScale(2).reverse();
            setLocked(false);
            refreshLenis();
            header.setAttribute("data-lenis-prevent", "false");
        }
    }, [isMenuOpen, setLocked, refreshLenis]);

    const handleScroll = useCallback(() => {
        const scrollTop = window.scrollY;

        if (scrollTop < 200) {
            setIsSticky(false);
        } else if (scrollTop > headerHeight.current) {
            setIsSticky(true);
        }

        if (!isMenuOpen) {
            if (scrollTop > lastScrollTop.current && scrollTop > 200) {
                setIsHidden(true);
            } else {
                setIsHidden(false);
            }
        }

        lastScrollTop.current = Math.max(scrollTop, 0);
    }, [isMenuOpen]);

    useLayoutEffect(() => {
        if (headerRef.current) {
            headerHeight.current = headerRef.current.offsetHeight;
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [handleScroll]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setIsMenuOpen(false);
            setIsSticky(false);
            refreshLenis();
        }, 200);
        return () => clearTimeout(timeout);
    }, [pathname, refreshLenis]);

    return (
        <>
            <header
                ref={headerRef}
                className={clsx(
                    "main_header",
                    isSticky && "header_sticky",
                    isHidden && "header_hide",
                    isTransparent && "transparent",
                )}
            >
                <div className="header_inner">
                    <TransitionLink href="/" className="header_logo">
                        <Image
                            src="/images/logo.svg"
                            width={140}
                            height={52}
                            alt="Kivano Toys"
                        />
                    </TransitionLink>

                    <nav className="header_nav">
                        <ul className="nav_pill">
                            {menuItems.map((item, index) => (
                                <MenuItem key={item.link} index={index} item={item} />
                            ))}
                        </ul>
                    </nav>

                    <div className="header_actions ml-auto">
                        <button className="btn_search btn_shine !hidden md:!flex">
                            <i className="fa-solid fa-magnifying-glass" />
                        </button>

                        <TransitionLink href="/download-brochure" className="btn_download btn_shine !hidden md:!flex">
                            <span className="lable">Download Brochure</span>
                            <span className="btn_icon">
                                <i className="fa-solid fa-arrow-down" />
                            </span>
                        </TransitionLink>

                        <button
                            className={clsx(
                                "mobile_menu_toggle lg:!hidden",
                                isMenuOpen && "active",
                            )}
                            onClick={toggleMenu}
                            aria-label="Toggle Menu"
                        >
                            {isMenuOpen ? closeBars : menuBars}
                        </button>
                    </div>
                </div>
                <div
                    ref={panelRef}
                    className={clsx("mobile_menu_panel", isMenuOpen && "active")}
                >
                    <nav className="mobile_menu_nav">
                        <ul ref={menuRef} className="menu_list">
                            {menuItems.map((item, index) => (
                                <MenuItem
                                    key={item.link}
                                    index={index}
                                    item={item}
                                    hoveredIndex={hoveredIndex}
                                    setHoveredIndex={setHoveredIndex}
                                    onClick={closeMenu}
                                />
                            ))}
                        </ul>
                    </nav>
                </div>
            </header>

            <div
                ref={overlayRef}
                className={clsx("header_overlay", isMenuOpen && "active")}
                onClick={closeMenu}
            />
        </>
    );
};

export default MainHeader;
