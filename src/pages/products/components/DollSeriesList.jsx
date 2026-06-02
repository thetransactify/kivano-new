import useMobile from "@/hooks/useMobile";
import { useClassNames } from "@/hooks/useClassNames";
import SwiperCarousel from "@/components/Swiper/SwiperCarousel";
import { SwiperSlide } from "swiper/react";
import TextSplit from "@/components/TextSplit";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import Image from "@/components/Image";
import { DollCard } from "./ProductCard";
import { useRef } from "react";

const DollSeriesList = ({
    data = [],
    className,
    title = "Doll Series",
}) => {
    const isMobile = useMobile();
    const listRef = useRef(null);

    const classes = useClassNames();

    if (!data?.length) return null;

    return (
        <div className={classes("doll_series_sec", className)}>
            <ScrollReveal delay={0.2}>
                <div className="inner_container">
                    <TextSplit reveal={true} revealLetters={true}>
                        <h3 className="heading_text relative z-1">
                            {title}
                        </h3>
                    </TextSplit>

                    {isMobile ? (
                        <div className="doll_series_slider w-full mt-[4rem] mb-[2rem]" ref={listRef}>
                            <SwiperCarousel
                                slidesPerView={1.1}
                                spaceBetween={16}
                                loop={false}
                                navigationBtns={true}
                                breakpoints={{
                                    424: {
                                        slidesPerView: 1.25,
                                    },

                                    640: {
                                        slidesPerView: 2.1,
                                        spaceBetween: 25
                                    },

                                    769: {
                                        slidesPerView: 2.4,
                                        spaceBetween: 25
                                    },
                                }}
                            >
                                {data.map((item, index) => (
                                    <SwiperSlide key={index}>
                                        <DollCard
                                            item={item}
                                            index={index}
                                            triggerRef={listRef}
                                        />
                                    </SwiperSlide>
                                ))}
                            </SwiperCarousel>
                        </div>
                    ) : (
                        <div className="categories_list mt-[4rem] mb-[2rem]">
                            {data.map((item, index) => (
                                <DollCard
                                    key={index}
                                    item={item}
                                    index={index}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </ScrollReveal>

            <div className="heart_2_img">
                <ScrollReveal direction="zoom-in" offset={30}>
                    <Image
                        src={"/images/heart_2.png"}
                        alt=""
                    />
                </ScrollReveal>
            </div>

            <div className="heart_3_img">
                <ScrollReveal direction="zoom-in" offset={30}>
                    <Image
                        src={"/images/heart_3.png"}
                        alt=""
                    />
                </ScrollReveal>
            </div>
        </div>
    );
};

export default DollSeriesList;