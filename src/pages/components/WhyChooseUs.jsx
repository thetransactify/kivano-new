import Image from "@/components/Image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import SectionTitle from "@/components/SectionTitle";
import SwiperCarousel from "@/components/Swiper/SwiperCarousel";
import useMobile from "@/hooks/useMobile";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { SwiperSlide } from "swiper/react";

const FeaturePoints = [
    {
        title: "Quality & Safe Materials",
        desc: "Made with virgin-grade PP & ABS, child-safe and long-lasting, with eco-friendly packaging.",
        x: "70%",
        y: "13%",
        side: "left",
    },
    {
        title: "Tested & Certified Safety",
        desc: "Global certifications and rigorous quality checks for worry-free play.",
        x: "75%",
        y: "50%",
        side: "left",
    },
    {
        title: "Affordable Bulk Deals",
        desc: "Factory-direct pricing with consistent quality across every order.",
        x: "70%",
        y: "90%",
        side: "left",
    },
    {
        title: "Wide Toy Selection",
        desc: "A diverse range of imaginative, educational, and fun toys for all ages.",
        x: "70%",
        y: "13%",
        side: "right",
    },
    {
        title: "Reliable Delivery",
        desc: "Fast turnaround and nationwide distribution to keep shelves stocked.",
        x: "75%",
        y: "50%",
        side: "right",
    },
    {
        title: "Dedicated Support",
        desc: "Responsive service team ensuring smooth coordination and customer satisfaction.",
        x: "70%",
        y: "90%",
        side: "right",
    },
];

const CONFIG = {
    dotCount: 6,
    customAngles: {
        0: 220,
        1: 180,
        2: 140,

        3: 320.5,
        4: 0,
        5: 40,
    },
};

const WhyChooseUs = () => {
    const [size, setSize] = useState(0);

    const circleRef = useRef(null);

    const isMobile = useMobile(991);

    useLayoutEffect(() => {
        const el = circleRef.current;

        if (!el) return;

        const resize = () => {
            setSize(el.offsetWidth);
        };

        resize();

        const observer = new ResizeObserver(resize);

        observer.observe(el);

        return () => observer.disconnect();
    }, []);

    const radiusOffset = 0;
    const radius = size / 2 - radiusOffset;
    const startAngleDeg = 238;
    const startAngle = (startAngleDeg * Math.PI) / 180;

    const points = useMemo(() => {
        return Array.from({ length: CONFIG.dotCount }, (_, i) => {
            let angle;

            if (CONFIG.customAngles[i] !== undefined) {
                angle = (CONFIG.customAngles[i] * Math.PI) / 180;
            } else {
                const progress = i / CONFIG.dotCount;

                angle = -progress * Math.PI * 2 + startAngle;
            }

            return {
                x: size / 2 + radius * Math.cos(angle),

                y: size / 2 + radius * Math.sin(angle),
            };
        });
    }, [radius, size, startAngle]);

    return (
        <section className="whychooseus_sec">
            <div className="container">
                <SectionTitle title={"Why choose Kivano?"} />

                {isMobile ? (
                    <div className="whychooseus_slider w-full">
                        <div className="mobile_character">
                            <div className="image_wrapper">
                                <Image
                                    src="/images/character_5.png"
                                    alt="character"
                                    width={300}
                                    height={400}
                                    className="object-contain"
                                />
                            </div>
                        </div>


                        <SwiperCarousel
                            slidesPerView={1.12}
                            spaceBetween={15}
                            loop={false}
                            breakpoints={{
                                575: {
                                    slidesPerView: 1.5,
                                },
                                767: {
                                    slidesPerView: 2.5,
                                },
                            }}
                        >
                            {FeaturePoints.map((item, index) => (
                                <SwiperSlide key={index}>
                                    <div className="feature_item">
                                        <div className="inner_wrapper">
                                            <h3 className="title_text">{item.title}</h3>

                                            <p className="desc_text">{item.desc}</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </SwiperCarousel>
                    </div>
                ) : (
                    <div className="mt-[4rem] relative w-full flex justify-center items-center">
                        <div className="relative circle_container" ref={circleRef}>
                            <div className="absolute inset-0 rounded-full border border-white/40" />

                            {points.map((point, i) => (
                                <span
                                    key={i}
                                    title={`Dot ${i + 1}`}
                                    className="absolute w-5 h-5 bg-white rounded-full"
                                    style={{
                                        left: point.x,
                                        top: point.y,
                                        transform: "translate(-50%, -50%)",
                                    }}
                                ></span>
                            ))}

                            <div className="image_wrapper absolute top-1/2 left-[52%] -translate-x-1/2 -translate-y-1/2 w-[60%]">
                                <Image
                                    src="/images/character_5.png"
                                    alt="character"
                                    width={500}
                                    height={656}
                                    className="object-contain"
                                />
                            </div>
                        </div>

                        {FeaturePoints.map((item, index) => {
                            const isLeft = item.side === "left";

                            const leftIndex = FeaturePoints.filter(
                                (p) => p.side === "left",
                            ).findIndex((p) => p === item);

                            const rightIndex = FeaturePoints.filter(
                                (p) => p.side === "right",
                            ).findIndex((p) => p === item);

                            const delay =
                                item.side === "left" ? leftIndex * 0.1 : rightIndex * 0.1;

                            return (
                                <div
                                    key={index}
                                    className={`feature_item absolute ${isLeft ? "text-right" : ""
                                        }`}
                                    style={{
                                        top: item.y,

                                        ...(isLeft
                                            ? {
                                                right: item.x,
                                            }
                                            : {
                                                left: item.x,
                                            }),
                                    }}
                                >
                                    <ScrollReveal
                                        direction={isLeft ? "fade-left" : "fade-right"}
                                        delay={delay}
                                    >
                                        <div className="inner_wrapper">
                                            <h3 className="title_text">{item.title}</h3>

                                            <p className="desc_text">{item.desc}</p>
                                        </div>
                                    </ScrollReveal>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};

export default WhyChooseUs;
