import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";
import { useClassNames } from "../hooks/useClassNames";
import { headerConfig } from "../routes/routeConfig";
import Footer from "@/components/footer/Footer";
import MainHeader from "@/components/header/MainHeader";
import ClickSpark from "@/components/ClickSpark";
import useMobile from "@/hooks/useMobile";

const AppLayout = () => {
    const location = useLocation();
    const pathname = location.pathname;

    const classes = useClassNames();
    const mainRef = useRef();

    const isMobile = useMobile();

    const selectedRoutes = headerConfig.nonTransparentRoutes;
    const isHeaderNotTransparent = selectedRoutes.includes(pathname);

    useLayoutEffect(() => {
        const header = document.querySelector("header");
        const main = mainRef.current;

        if (!header || !main) return;

        let rafId;

        const update = () => {
            cancelAnimationFrame(rafId);

            rafId = requestAnimationFrame(() => {
                header.style.setProperty("--header-space", `${header.offsetHeight}px`);

                main.style.setProperty("--header-space", `${header.offsetHeight}px`);

                if (!isHeaderNotTransparent) {
                    main.style.marginTop = `${header.offsetHeight}px`;
                } else {
                    main.style.marginTop = "";
                }
            });
        };

        update();

        const observer = new ResizeObserver(update);

        observer.observe(header);

        return () => {
            observer.disconnect();

            cancelAnimationFrame(rafId);
        };
    }, [isHeaderNotTransparent, pathname, isMobile]);

    const layoutContent = (
        <>
            <MainHeader isTransparent={!isHeaderNotTransparent} />
            <main
                className={classes(isHeaderNotTransparent && "top-space-margin")}
                ref={mainRef}
            >
                <Outlet />
            </main>
            <Footer />
        </>
    );

    if (isMobile) {
        return layoutContent;
    }

    return (
        <ClickSpark
            sparkColor="#ffffff"
            sparkSize={20}
            sparkRadius={40}
            sparkCount={12}
            duration={600}
        >
            {layoutContent}
        </ClickSpark>
    );
};

export default AppLayout;
