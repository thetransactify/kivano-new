import ParallaxWrapper from "@/components/Parallax/ParallaxWrapper";
import { StatsList2 } from "../components/StatsSec";
import TestimonialSec from "../components/TestimonialSec";
import Image from "@/components/Image";
import WhyChooseUs from "../components/WhyChooseUs";
import { StarTypeTwo } from "@/components/Stars";
import PageHeader from "../components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";

const aboutData = [
    {
        tag: "Our Story",
        tagClass: "orange",
        title: <>Built on Experience. Designed for Today.</>,
        content: (
            <>
                <p>
                    Kivano Toys marks the beginning of a new chapter, built on a legacy of
                    20+ years in distribution and 15+ years in manufacturing excellence.
                    With deep roots in India’s consumer products industry, we have
                    successfully built and scaled brands like Unix, Aibex and UCase. This
                    experience gives us a strong foundation in product quality,
                    large-scale manufacturing and nationwide distribution. With Kivano, we
                    bring this proven expertise into the world of toys, combining
                    imagination with precision manufacturing to create products that don’t
                    just look good but perform in the market.
                </p>
            </>
        ),
    },
    {
        tag: "Our Approach",
        tagClass: "purple",
        title: <>For Partners, Not Just Customers</>,
        content: (
            <>
                <p>
                    Kivano Toys is not a direct-to-consumer platform, it is built to
                    support distributors, retailers and business partners. This platform
                    gives you a clear view of our capabilities, product range and
                    standards, while enabling direct collaboration for:
                </p>
                <ul className="chips">
                    <li>Product inquiries</li>
                    <li>Bulk orders</li>
                    <li>Distribution partnerships</li>
                </ul>
            </>
        ),
    },
    {
        tag: "Our Promise",
        tagClass: "green",
        title: <>More Than Products</>,
        content: (
            <>
                <p>
                    We believe toys are a part of how children learn, explore and grow.
                    With our legacy, infrastructure and commitment to quality, we aim to
                    build:
                </p>
                <ul className="chips">
                    <li>Strong retail partnerships</li>
                    <li>Reliable product ecosystems</li>
                    <li>Long-term value for all</li>
                </ul>
                <p>
                    Our growing portfolio reflects a balance of fun, learning and
                    reliability — designed for both kids and the people buying for them.
                </p>
            </>
        ),
    },
];

const AboutPage = () => {
    return (
        <>
            <PageHeader
                pageTitle={"<b>About</b> us"}
                starsChildren={
                    <>
                        <StarTypeTwo className="star-left-top" />
                    </>
                }
            />

            <section className="about_inner_sec !pt-0">
                <div className="container">
                    <div className="w-full text_wrapper flex flex-col items-center text-center">
                        {aboutData.map((item, index) => (
                            <ScrollReveal direction="fade-up" offset={40} delay={index * 0.06} key={index}>
                                <div className="about_block">
                                    <div className="tag_wrapper">
                                        <span className={`tag ${item.tagClass}`}>{item.tag}</span>
                                    </div>
                                    <div className="inner_content">
                                        <h2 className="title_text">{item.title}</h2>
                                        {item.content}
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="!pt-0">
                <div className="container">
                    <div className="image_wrapper relative w-full min-h-[280px] aspect-[3/1.5] rounded-[clamp(14px,2vw,2rem)] overflow-hidden">
                        <ParallaxWrapper offset={10}>
                            <Image
                                src={"/images/about_img.jpg"}
                                alt=""
                                className="w-full h-full object-cover"
                            />
                        </ParallaxWrapper>
                    </div>
                </div>
            </section>

            <section>
                <div className="container">
                    <StatsList2 />
                </div>
            </section>

            <WhyChooseUs />

            <TestimonialSec />
        </>
    );
};

export default AboutPage;
