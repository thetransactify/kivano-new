import Image from "@/components/Image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import SectionTitle from "@/components/SectionTitle";
import SwiperCarousel from "@/components/Swiper/SwiperCarousel";
import { useClassNames } from "@/hooks/useClassNames";
import useMobile from "@/hooks/useMobile";
import { useRef } from "react";
import { SwiperSlide } from "swiper/react";

const features = [
    {
        title: "Wide Toy Selection",
        desc: "A diverse range of imaginative, educational, and fun toys for all ages.",
        className: "purple",
    },
    {
        title: "Affordable Bulk Deals",
        desc: "Factory-direct pricing with consistent quality across every order.",
        className: "orange",
    },
    {
        title: "Reliable Delivery",
        desc: "Fast turnaround and nationwide distribution to keep shelves stocked.",
        className: "blue",
    },
    {
        title: "Quality & Safe Materials",
        desc: "Made with virgin-grade PP & ABS, child-safe and long-lasting, with eco-friendly packaging.",
        className: "green",
    },
    {
        title: "Dedicated Support",
        desc: "Responsive service team ensuring smooth coordination and customer satisfaction.",
        className: "violet",
    },
    {
        title: "Tested & Certified Safety",
        desc: "Global certifications and rigorous quality checks for worry-free play.",
        className: "white",
    },
];

const WhyUsSec = () => {
    const classes = useClassNames();
    const isMobile = useMobile();

    const containerTriggerRef = useRef(null);

    return (
        <section className="whyus_sec">
            <div className="container">
                <SectionTitle title={"Why choose us?"} />

                {isMobile ? (
                    <div className="whyus_features_carousel w-full">
                        <div className="character_img">
                            <Image src={"/images/character_3.png"} />
                        </div>

                        <SwiperCarousel
                            slidesPerView={1.12}
                            spaceBetween={10}
                            centeredSlides={true}
                            loop={false}
                            grabCursor={true}
                            effect="coverflow"
                            coverflowEffect={{
                                rotate: 0,
                                stretch: 0,
                                depth: 120,
                                modifier: 2,
                                scale: 0.9,
                                slideShadows: false,
                            }}
                            breakpoints={{
                                424: {
                                    slidesPerView: 1.5,
                                },
                                575: {
                                    slidesPerView: 2,
                                },
                                767: {
                                    slidesPerView: 2.5,
                                },
                            }}
                        >
                            {features.map((item, index) => (
                                <SwiperSlide key={index}>
                                    <div className={classes("feature_item", item.className)}>
                                        <h3 className="title_text">{item.title}</h3>

                                        <p>{item.desc}</p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </SwiperCarousel>
                    </div>
                ) : (
                    <div className="w-full whyus_features" ref={containerTriggerRef}>
                        {features.map((item, index) => (
                            <ScrollReveal key={index} direction="zoom-in" delay={index * 0.05} triggerRef={containerTriggerRef}>
                                <div className={classes("feature_item", item.className)}>
                                    <h3 className="title_text">{item.title}</h3>

                                    <p>{item.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}

                        <div className="character_img">
                            <Image src={"/images/character_3.png"} />
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default WhyUsSec;
