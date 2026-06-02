import InfiniteMarquee from "@/components/InfiniteMarquee";
import SectionTitle from "@/components/SectionTitle";
import { useClassNames } from "@/hooks/useClassNames";

const testimonials = [
    {
        rating: 5,
        quote:
            "Absolutely loved the quality. The finish and detailing are top-notch.",
        name: "Aarav Sharma",
    },
    {
        rating: 4.5,
        quote:
            "Great experience overall. Fast delivery and amazing product quality.",
        name: "Riya Patel",
    },
    {
        rating: 5,
        quote: "Exceeded my expectations. Will definitely order again.",
        name: "Kabir Singh",
    },
    {
        rating: 4,
        quote: "Very good quality for the price. Worth it.",
        name: "Ananya Gupta",
    },
    {
        rating: 4.5,
        quote: "Beautifully designed and well-built. Highly recommend.",
        name: "Ishaan Verma",
    },
    {
        rating: 5,
        quote: "One of the best purchases I've made recently. Loved it!",
        name: "Meera Nair",
    },
    {
        rating: 4,
        quote: "Good quality product, packaging was neat and secure.",
        name: "Rahul Mehta",
    },
    {
        rating: 4.5,
        quote: "Looks premium and feels durable. Totally satisfied.",
        name: "Sneha Reddy",
    },
    {
        rating: 5,
        quote: "Perfect for gifting. Everyone loved it!",
        name: "Aditya Joshi",
    },
    {
        rating: 3.5,
        quote: "Product is nice, delivery could have been faster.",
        name: "Karan Malhotra",
    },
    {
        rating: 4,
        quote: "Decent quality and smooth experience overall.",
        name: "Pooja Sharma",
    },
    {
        rating: 5,
        quote: "Highly impressed with the craftsmanship and finish.",
        name: "Vikram Desai",
    },
];

const StarRating = ({ rating }) => {
    return (
        <div className="stars">
            {[1, 2, 3, 4, 5].map((i) => {
                if (rating >= i) return <i key={i} className="fa-solid fa-star" />;
                if (rating >= i - 0.5)
                    return <i key={i} className="fa-solid fa-star-half-stroke" />;
                return <i key={i} className="fa-regular fa-star" />;
            })}
        </div>
    );
};

const TestimonialCard = ({ item }) => (
    <div className="testimonial_card">
        <StarRating rating={item.rating} />
        <div className="inner">
            <p className="review_text">{item.quote}</p>
            <span className="name_text">{item.name}</span>
        </div>
    </div>
);

const TestimonialSec = ({ marqueeClassName }) => {
    const classes = useClassNames();
    const mid = Math.ceil(testimonials.length / 2);
    const row1 = testimonials.slice(0, mid);
    const row2 = testimonials.slice(mid);

    return (
        <>
            <section className="testimonial_sec !pb-0">
                <div className="container">
                    <SectionTitle title={"What our happy <br/> customer say"} />
                </div>
            </section>
            <div className={classes("flex flex-col gap-[2rem] testimonials_container w-full", marqueeClassName)}>
                <InfiniteMarquee direction="left" speed={80} gap={18}>
                    {row1.map((item, i) => (
                        <TestimonialCard key={i} item={item} />
                    ))}
                </InfiniteMarquee>

                <InfiniteMarquee direction="right" speed={80} gap={18}>
                    {row2.map((item, i) => (
                        <TestimonialCard key={i} item={item} />
                    ))}
                </InfiniteMarquee>
            </div>
        </>
    );
};

export default TestimonialSec;
