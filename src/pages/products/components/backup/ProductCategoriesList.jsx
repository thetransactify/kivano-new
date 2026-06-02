import { useRef } from "react";
import useMobile from "@/hooks/useMobile";
import SwiperCarousel from "@/components/Swiper/SwiperCarousel";
import { SwiperSlide } from "swiper/react";
import { ProductCategoryCard } from "./ProductCard";
import { useClassNames } from "@/hooks/useClassNames";

const ProductCategoriesList = ({
    data = [],
    className,
}) => {
    const isMobile = useMobile();
    const classes = useClassNames();
    const listRef = useRef(null);

    if (!data?.length) return null;

    return isMobile ? (
        <div className={classes("categories_slider w-full", className)} ref={listRef}>
            <SwiperCarousel
                slidesPerView={1.1}
                spaceBetween={25}
                loop={false}
                breakpoints={{
                    424: {
                        slidesPerView: 1.5,
                    },

                    640: {
                        slidesPerView: 2.1,
                    },

                    769: {
                        slidesPerView: 2.5,
                    },
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={index}>
                        <ProductCategoryCard
                            item={item}
                            index={index}
                            triggerRef={listRef}
                        />
                    </SwiperSlide>
                ))}
            </SwiperCarousel>
        </div>
    ) : (
        <div className={classes("categories_list", className)}>
            {data.map((item, index) => (
                <ProductCategoryCard
                    key={index}
                    item={item}
                    index={index}
                />
            ))}
        </div>
    );
};

export default ProductCategoriesList;