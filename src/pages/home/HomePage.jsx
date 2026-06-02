import HeroSec from "./components/HeroSec";
import CategoriesSec from "./components/CategoriesSec";
import BestsellerSec from "./components/BestsellerSec";
import AboutSec from "./components/AboutSec";
import WhyUsSec from "./components/WhyUsSec";
import TestimonialSec from "../components/TestimonialSec";
import EnquireSec from "../components/EnquireSec";

const HomePage = () => {
    return (
        <>
            <HeroSec />
            <CategoriesSec />
            <BestsellerSec />
            <AboutSec />
            <WhyUsSec />
            <TestimonialSec marqueeClassName={"!pb-0 md:!pb-[var(--content-padding-y)]"} />
            <EnquireSec />
        </>
    );
};

export default HomePage;
