import Button from "@/components/Button/Button";
import Image from "@/components/Image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import SectionTitle from "@/components/SectionTitle";
import TextSplit from "@/components/TextSplit";
import { StatsList1 } from "@/pages/components/StatsSec";

const AboutSec = () => {

    return (
        <section className="about_sec">
            <div className="container">
                <SectionTitle title={"A little about us"} />

                <div className="about_container flex flex-wrap w-full">
                    <div className="left_col flex flex-col items-start relative">
                        <span className="tag orange">Our Story</span>

                        <TextSplit reveal={true}>
                            <h3>Built on Experience. <br /> Designed for Today.</h3>
                        </TextSplit>
                        
                        <p>
                            Kivano Toys marks the beginning of a new chapter, built on a
                            legacy of <strong>20+ years</strong> in distribution and <strong>15+ years</strong> in manufacturing
                            excellence.
                        </p>

                        <p>
                            With deep roots in India’s consumer products industry, we have
                            successfully built and scaled brands like <strong>Unix, Aibex and UCase.</strong>
                            This experience gives us a strong foundation in product quality,
                            large-scale manufacturing and nationwide distribution.
                        </p>
                        <p>
                            With Kivano, we bring this proven expertise into the world of
                            toys, combining imagination with precision manufacturing to create
                            products that don’t just look good but perform in the market.
                        </p>

                        <Button textLabel={"Read more"} link={"/about-us"} className={"mt-[clamp(1rem,2vw,2rem)]"}/>
                    </div>

                    <div className="image_wrapper">
                        <ScrollReveal direction="fade-right">
                            <Image src="/images/character_2.png" alt="character" width={500} />
                        </ScrollReveal>
                    </div>
                </div>

                <StatsList1/>
            </div>
        </section>
    );
};

export default AboutSec;
