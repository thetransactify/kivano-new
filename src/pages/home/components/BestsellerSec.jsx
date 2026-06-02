import Image from "@/components/Image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import SectionTitle from "@/components/SectionTitle";
import useMobile from "@/hooks/useMobile";
import SwiperCarousel from "@/components/Swiper/SwiperCarousel";
import { SwiperSlide } from "swiper/react";
import { bestSellers } from "@/lib/data";

const BestsellerSec = () => {
    const isMobile = useMobile();

    return (
        <section className="bestseller_sec">
            <div className="container">
                <SectionTitle title={"Explore our <br /> best sellers"} />

                {isMobile ? (
                    <div className="products_slider w-full">
                        <SwiperCarousel
                            slidesPerView={1.1}
                            spaceBetween={16}
                            loop={false}
                            breakpoints={{
                                424: {
                                    slidesPerView: 1.5,
                                },
                                575: {
                                    slidesPerView: 2,
                                },
                                767: {
                                    slidesPerView: 2.1,
                                },
                                991: {
                                    slidesPerView: 3,
                                },
                            }}
                        >
                            {bestSellers.map((item, index) => {
                                return (
                                    <SwiperSlide key={index}>
                                        <div className="card_wrapper">
                                            <div className="product_card">
                                                <div className="product_image">
                                                    <Image src={item.image} alt="" />
                                                </div>

                                                <div className="card_content">
                                                    <h3 className="title_text">
                                                        {item.name}
                                                    </h3>

                                                    <p className="sku_text">
                                                        {item.sku}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                );
                            })}
                        </SwiperCarousel>
                    </div>
                ) : (
                    <div className="products_list lg:mt-[2rem] w-full">
                        {bestSellers.map((item, index) => {
                            return (
                                <ScrollReveal
                                    direction="fade-up"
                                    delay={index * 0.08}
                                    key={index}
                                >
                                    <div className="card_wrapper">
                                        <div className="product_card">
                                            <div className="product_image">
                                                <Image src={item.image} alt="" />
                                            </div>

                                            <div className="card_content">
                                                <h3 className="title_text">
                                                    {item.name}
                                                </h3>

                                                <p className="sku_text">
                                                    {item.sku}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};

export default BestsellerSec;