import { memo, useCallback } from "react";
import clsx from "clsx";
import TransitionLink from "../TransitionLink";

const MenuItem = ({
    index,
    item,
    className = "",
    hoveredIndex = null,
    setHoveredIndex,
    onClick,
    children,
}) => {
    const isHovered =
        hoveredIndex !== null &&
        hoveredIndex !== index;

    const handleMouseEnter = useCallback(() => {
        setHoveredIndex?.(index);
    }, [index, setHoveredIndex]);

    const handleMouseLeave = useCallback(() => {
        setHoveredIndex?.(null);
    }, [setHoveredIndex]);

    const handleClick = useCallback(() => {
        onClick?.(item, index);
    }, [item, index, onClick]);

    return (
        <li className="menu_item">
            <TransitionLink
                href={item.link}
                className={clsx(
                    className, "nav_link",
                    isHovered && "hovered",
                )}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
            >
                {children || <span>{item.label}</span>}
            </TransitionLink>
        </li>
    );
};

export default memo(MenuItem);