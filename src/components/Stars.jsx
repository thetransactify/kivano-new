import { useClassNames } from "../hooks/useClassNames";

export const StarShape = ({ className = "" }) => {
    return (
        <svg
            viewBox="0 0 200 200"
            className={`w-full h-full ${className} animate-[glitter_1.5s_cubic-bezier(0.4,1,0.68,1)_infinite]`}
            fill="white"
            preserveAspectRatio="xMidYMid meet"
        >
            <path d="M100 10 C110 70,130 90,190 100 C130 110,110 130,100 190 C90 130,70 110,10 100 C70 90,90 70,100 10 Z" />
        </svg>
    );
};

export const StarTypeOne = ({ className }) => {
    const classes = useClassNames();

    return (
        <div
            className={classes(
                "absolute pointer-events-none w-[90px] h-[90px]",
                className,
            )}
        >
            <div className="absolute bottom-0 left-0 w-[85%] h-auto">
                <StarShape className="opacity-60 [animation-delay:0.2s]" />
            </div>

            <div className="absolute top-0 right-0 w-[35%] h-auto">
                <StarShape className="opacity-80 [animation-delay:0.8s]" />
            </div>
        </div>
    );
};

export const StarTypeTwo = ({ className }) => {
    const classes = useClassNames();

    return (
        <div
            className={classes(
                "absolute pointer-events-none w-[90px] h-[90px]",
                className,
            )}
        >
            <div className="absolute top-0 left-0 w-[85%] h-auto">
                <StarShape className="opacity-60 [animation-delay:0.8s]" />
            </div>

            <div className="absolute bottom-0 right-0 w-[35%] h-auto">
                <StarShape className="opacity-80 [animation-delay:0.2s]" />
            </div>
        </div>
    );
};

export const StarTypeThree = ({ className }) => {
    const classes = useClassNames();

    return (
        <div
            className={classes(
                "absolute pointer-events-none flex items-center justify-center",
                className,
            )}
        >
            <div className="w-[85%] h-auto">
                <StarShape className="opacity-70" />
            </div>
        </div>
    );
};
