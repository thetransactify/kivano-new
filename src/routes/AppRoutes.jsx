import { lazy, Suspense, useMemo } from "react";
import { Route, Routes, useLocation } from "react-router";
import { useCustomRouter } from "./custom-router/CustomRouterContext";
import AppLayout from "../layouts/AppLayout";
import PageWrapper from "./PageWrapper";
import ProductPageLayout from "@/layouts/ProductPageLayout";
const HomePage = lazy(() => import("../pages/home/HomePage"))
const AboutPage = lazy(() => import("../pages/about/AboutPage"))
const OurProducts = lazy(() => import("../pages/products/OurProducts"))
const ProductDetails = lazy(() => import("../pages/products/ProductDetails"))
const CartPage = lazy(() => import("../pages/cart/CartPage"));
const TermsPage = lazy(() => import("../pages/TermsPage"));
const ProductCategories = lazy(() => import("../pages/products/ProductCategories"));
const ProductCategoryPage = lazy(() => import("../pages/products/ProductCategoryPage"));
// const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

const ContactPage = lazy(() => import("../pages/contact/ContactPage"))
const DownloadBrochurePage = lazy(() => import("../pages/contact/DownloadBrochurePage"))

const AppRoutes = () => {
    const location = useLocation();
    const { customPathname } = useCustomRouter();

    const routedLocation = useMemo(
        () => ({
            ...location,
            pathname: customPathname,
        }),
        [location, customPathname],
    );

    const AllRoutes = [
        {
            path: "/",
            component: <HomePage />
        },
        {
            path: "/about-us",
            component: <AboutPage />
        },
        {
            path: "/products",
            component: <ProductPageLayout />,
            routes: [
                {
                    path: "",
                    component: <OurProducts />,
                },
                {
                    path: "categories",
                    component: <ProductCategories />,
                },
                {
                    path: "categories/:categorySlug",
                    component: <ProductCategoryPage />,
                },
                {
                    path: ":slug",
                    component: <ProductDetails />,
                },
            ],
        },
        {
            path: "/cart",
            component: <CartPage />
        },
        {
            path: "/terms-and-conditions",
            component: <TermsPage />
        },
        {
            path: "/download-brochure",
            component: <DownloadBrochurePage />
        },
        {
            path: "/contact-us",
            component: <ContactPage />
        },
    ];

    return (
        <div className="main-wrapper">
            <div className="page-content">
                <Suspense fallback={<div className="loader"></div>}>
                    <Routes location={routedLocation}>
                        <Route element={<AppLayout />}>
                            {AllRoutes.map((page, index) => (
                                <Route
                                    path={page.path}
                                    element={
                                        <PageWrapper key={customPathname}>
                                            {page.component}
                                        </PageWrapper>
                                    }
                                    key={index}
                                >
                                    {page.routes?.map((subPage, subPageIndex) => (
                                        <Route
                                            path={subPage.path}
                                            element={
                                                <PageWrapper key={customPathname}>
                                                    {subPage.component}
                                                </PageWrapper>
                                            }
                                            key={subPageIndex}
                                        />
                                    ))}
                                </Route>
                            ))}
                        </Route>
                    </Routes>
                </Suspense>
            </div>
        </div>
    );
};

export default AppRoutes;
