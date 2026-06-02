import { useRef } from "react";
import Image from "@/components/Image";
import Parallax from "@/components/Parallax/Parallax";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import { StarTypeOne, StarTypeThree, StarTypeTwo } from "@/components/Stars";
import TextSplit from "@/components/TextSplit";

const HeroSec = () => {
    const secRef = useRef(null);

    return (
        <section className="hero-sec !overflow-visible" ref={secRef}>
            <div className="container relative pb-0">
                <StarTypeTwo className="star-left-top" />
                <StarTypeThree className="star-right-single" />

                <div className="w-full text-center relative flex flex-col items-center z-10">
                    <TextSplit reveal={true} revealLetters={true}>
                        <h1 className="text-white uppercase font-extrabold leading-[1] title-text">
                            Trusted By
                            <br />
                            Retailers
                            <br />
                            <b>Loved By Kids</b>
                        </h1>
                    </TextSplit>

                    <TextSplit reveal={true} revealDelay={0.6}>
                        <p className="text-white description-text leading-[1.6] mx-auto">
                            consistent manufacturing, vibrant detailing, and eco-friendly{" "}
                            <br />
                            packaging keep shelves exciting and parents confident.
                        </p>
                    </TextSplit>

                    <StarTypeOne className="star-left-bottom" />
                </div>

                <Parallax parentClassName=".hero-sec">
                    <div className="hero_character mt-[clamp(1.5rem,4vw,3rem)] flex justify-center relative z-10">
                        <div className="w-[clamp(180px,26vw,340px)]">
                            <ScrollReveal
                                direction="fade-up"
                                delay={0.2}
                                offset={30}
                            >
                                <Image
                                    src={"/images/hero-character.png"}
                                    priority
                                    width={300}
                                />
                            </ScrollReveal>
                        </div>
                    </div>
                </Parallax>

                <Parallax parentClassName=".hero-sec">
                    <div className="cloud_img_big">
                        <ScrollReveal
                            direction="fade-right"
                            delay={0.4}
                            offset={30}
                        >
                            <Image
                                src={"images/cloud_1.png"}
                                alt=""
                                priority
                                width={200}
                            />
                        </ScrollReveal>
                    </div>
                </Parallax>

                <Parallax parentClassName=".hero-sec">
                    <div className="cloud_img_small">
                        <ScrollReveal
                            direction="fade-left"
                            delay={0.4}
                            offset={30}
                        >
                            <Image
                                src={"images/cloud_1.png"}
                                alt=""
                                width={400}
                            />
                        </ScrollReveal>
                    </div>
                </Parallax>
            </div>
        </section>
    );
};

export default HeroSec;
