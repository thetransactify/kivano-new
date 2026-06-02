const Image = ({
    src,
    alt = "",
    width,
    height,
    loading = "lazy",
    priority = false,
    ...rest
}) => {
    const isDev = import.meta.env.DEV;
    const isPriority = priority === true;

    const isSvg = src?.toLowerCase().endsWith(".svg");
    const base = src?.replace(/\.(png|jpg|jpeg|webp|avif)$/i, "");

    return (
        <picture>
            {!isDev && !isSvg && (
                <>
                    <source srcSet={`${base}.avif`} type="image/avif" />
                    <source srcSet={`${base}.webp`} type="image/webp" />
                </>
            )}

            <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                loading={isPriority ? "eager" : loading}
                fetchPriority={isPriority ? "high" : "auto"}
                decoding="async"
                {...rest}
            />
        </picture>
    );
};

export default Image;