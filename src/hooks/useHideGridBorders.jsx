import { useEffect } from "react";

const useHideGridBorders = (containerRef, itemSelector) => {
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const apply = () => {
            const items = [...container.querySelectorAll(itemSelector)];

            if (!items.length) return;

            const columns = parseInt(
                getComputedStyle(container).getPropertyValue("--grid-view")
            );

            const total = items.length;
            const rows = Math.ceil(total / columns);

            items.forEach((item) => {
                item.style.borderRight = "";
                item.style.borderBottom = "";
            });

            items.forEach((item, index) => {
                const col = (index % columns) + 1;
                const row = Math.floor(index / columns) + 1;

                if (col === 1) {
                    item.classList.add("row-first-item");
                }

                if (col === columns || index === total - 1) {
                    item.style.borderRight = "none";
                }

                if (row === rows) {
                    item.style.borderBottom = "none";
                }
            });
        };

        apply();

        const resizeObserver = new ResizeObserver(apply);
        resizeObserver.observe(container);

        const mutationObserver = new MutationObserver(apply);

        mutationObserver.observe(container, {
            childList: true,
            subtree: true,
        });

        return () => {
            resizeObserver.disconnect();
            mutationObserver.disconnect();
        };
    }, [containerRef, itemSelector]);
};

export default useHideGridBorders;