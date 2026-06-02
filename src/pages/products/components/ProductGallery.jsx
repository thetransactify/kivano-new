import { useRef, useState } from "react";
import { SwiperSlide } from "swiper/react";
import { Fancybox } from "@fancyapps/ui";

import Image from "@/components/Image";
import SwiperCarousel from "@/components/Swiper/SwiperCarousel";
import { SwiperNav } from "@/components/Swiper/SwiperNav";

const ProductGallery = ({ gallery }) => {
    const swiperRef = useRef(null);

    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    const openGallery = (index) => {
        Fancybox.show(
            gallery.map((item) => ({
                src: item,
                type: "image",
            })),
            {
                startIndex: index,
            },
        );
    };

    return (
        <div className="product_gallery w-full">
            <div className="main_slider_wrapper relative  w-full">
                <SwiperCarousel
                    slidesPerView={1}
                    spaceBetween={window.innerWidth < 576 ? 10 : 14}
                    loop={false}
                    swiperRef={swiperRef}
                    thumbs={{
                        swiper:
                            thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
                    }}
                >
                    {gallery.map((item, index) => (
                        <SwiperSlide key={index}>
                            <button className="main_image" onClick={() => openGallery(index)}>
                                <Image
                                    src={item}
                                    alt=""
                                    className="w-full h-full object-contain"
                                />
                            </button>
                        </SwiperSlide>
                    ))}
                </SwiperCarousel>

                <SwiperNav swiperRef={swiperRef} />
            </div>

            <div className="thumbs_wrapper w-full">
                <SwiperCarousel
                    onSwiper={setThumbsSwiper}
                    slidesPerView={3}
                    loop={false}
                    breakpoints={{
                        576: {
                            slidesPerView: 3,
                            spaceBetween: 10,
                        },
                        768: {
                            slidesPerView: 4,
                            spaceBetween: 12,
                        },
                    }}
                    spaceBetween={8}
                    watchSlidesProgress
                    className="thumbs_slider"
                >
                    {gallery.map((item, index) => (
                        <SwiperSlide key={index}>
                            <button className="thumb_item">
                                <Image
                                    src={item}
                                    alt=""
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        </SwiperSlide>
                    ))}
                </SwiperCarousel>
            </div>
        </div>
    );
};

export default ProductGallery;
