import CustomRouterProvider from "./routes/custom-router/CustomRouterProvider";
import LenisProvider from "./context/Lenis/LenisProvider";
import LoaderProvider from "./context/Loader/LoaderProvider";
import AppRoutes from "./routes/AppRoutes";
import TransitionWrapper from "./routes/TransitionWrapper";
import ToastProvider from "./context/Toast/ToastProvider";
import ResizeProvider from "./context/Resize/ResizeProvider";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "./App.scss"
import "./pages/ProductPage.scss"

const App = () => {
    return (
        <>
            <CustomRouterProvider>
                <LenisProvider>
                    <LoaderProvider>
                        <ToastProvider>
                            <ResizeProvider>
                                <TransitionWrapper />
                                <AppRoutes />
                            </ResizeProvider>
                        </ToastProvider>
                    </LoaderProvider>
                </LenisProvider>
            </CustomRouterProvider>
        </>
    );
};

export default App;
