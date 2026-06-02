import "./styles.scss";
import TransitionLink from "../TransitionLink";
import { useClassNames } from "@/hooks/useClassNames";

const Button = ({
    textLabel,
    link = null,
    className,
    type = "button",
    disabled = false,
    ...props
}) => {
    const classes = useClassNames();
    const btnClass = classes("standard_btn", className, { disabled });

    if (link) {
        return (
            <TransitionLink
                href={link}
                className={btnClass}
                aria-label={textLabel}
                aria-disabled={disabled}
                tabIndex={disabled ? -1 : 0}
                {...props}
            >
                <span className="text_label">{textLabel}</span>
            </TransitionLink>
        );
    }

    return (
        <button
            type={type}
            className={btnClass}
            aria-label={textLabel}
            disabled={disabled}
            {...props}
        >
            <span className="text_label">{textLabel}</span>
        </button>
    );
};

export default Button;
