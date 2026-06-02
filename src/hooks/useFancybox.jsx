import { Fancybox } from "@fancyapps/ui";
import { useEffect } from "react";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

const useFancybox = () => {
    useEffect(() => {
        Fancybox.bind("[data-fancybox]", {
            animated: true,
            dragToClose: true,
            Thumbs: false,
            Toolbar: {
                display: {
                    left: [],
                    middle: [],
                    right: ["close"],
                },
            },
        });

        return () => {
            Fancybox.destroy();
        };
    }, []);
};

export default useFancybox;