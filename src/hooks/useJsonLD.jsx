import { useEffect } from "react";

export const useJsonLD = (data, id = "json-ld") => {
    useEffect(() => {
        if (!data) return;

        const existingScripts = document.querySelectorAll(`[data-jsonld="${id}"]`);
        existingScripts.forEach(el => el.remove());

        const schemas = Array.isArray(data) ? data : [data];

        schemas.forEach((schema, index) => {
            const script = document.createElement("script");
            script.type = "application/ld+json";
            script.setAttribute("data-jsonld", id);
            script.id = `${id}-${index}`;

            script.innerHTML = JSON.stringify(schema);

            document.head.appendChild(script);
        });

    }, [data, id]);
};