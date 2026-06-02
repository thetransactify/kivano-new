import { useEffect } from "react";
import { useClassNames } from "@/hooks/useClassNames";

const ToastMessage = ({ show, message, type = "success", onClose }) => {
    const classes = useClassNames();

    useEffect(() => {
        if (!show) return;

        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, [show, onClose]);

    const base =
        "fixed top-5 right-5 z-50 w-full max-w-sm p-4 rounded-xl shadow border flex items-center transition-all duration-300";

    const variants = {
        success: "bg-white text-gray-700 border-gray-200",
        error: "bg-white text-gray-700 border-gray-200",
        warning: "bg-white text-gray-700 border-gray-200",
        info: "bg-white text-gray-700 border-gray-200",
    };

    const icons = {
        success: "fa-circle-check text-green-500",
        error: "fa-circle-xmark text-red-500",
        warning: "fa-triangle-exclamation text-yellow-500",
        info: "fa-circle-info text-blue-500",
    };

    return (
        <div
            className={classes(
                base,
                variants[type],
                show
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-4 pointer-events-none"
            )}
            role="alert"
        >
            {/* Left Icon */}
            <i className={classes("fa-solid text-lg", icons[type])}></i>

            {/* Message */}
            <div className="ml-3 text-sm border-l border-gray-200 pl-3">
                {message}
            </div>

            {/* Close Button */}
            <button
                onClick={onClose}
                className="ml-auto flex items-center justify-center w-8 h-8 rounded hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition"
            >
                <i className="fa-solid fa-xmark"></i>
            </button>
        </div>
    );
};

export default ToastMessage;