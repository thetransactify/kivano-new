import SectionTitle from "@/components/SectionTitle";
import SwiperCarousel from "@/components/Swiper/SwiperCarousel";
import { SwiperSlide } from "swiper/react";
import { RelatedProductCard } from "./ProductCard";
import { memo, useRef } from "react";

const RelatedProductsSec = ({ products = [] }) => {
    const listRef = useRef(null);

    if (!products?.length) return null;

    return (
        <section className="related_products_sec">
            <div className="container">
                <SectionTitle title={"Related Products"} />

                <div className="w-full slider_container" ref={listRef}>
                    <SwiperCarousel
                        slidesPerView={1.2}
                        spaceBetween={12}
                        loop={false}
                        navigationBtns={true}
                        breakpoints={{
                            424: {
                                slidesPerView: 2,
                                spaceBetween: 12,
                            },
                            767: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },
                            1280: {
                                slidesPerView: 4,
                            },
                        }}
                    >
                        {products.map((item, index) => (
                            <SwiperSlide key={index}>
                                <RelatedProductCard item={item} index={index % 4} triggerRef={listRef} />
                            </SwiperSlide>
                        ))}
                    </SwiperCarousel>
                </div>
            </div>
        </section>
    );
};

export default memo(RelatedProductsSec);
