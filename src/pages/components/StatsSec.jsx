import Counter from "@/components/Counter"
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal"
import Tilt from "@/components/Tilt";
import { useClassNames } from "@/hooks/useClassNames";

const stats = [
    {
        value: 10,
        suffix: "+",
        suffixClass: "",
        label: "Toys categories",
        className: "purple",
    },
    {
        value: 450,
        suffix: "k+",
        suffixClass: "",
        label: "Toys Produced Monthly",
        className: "orange",
    },
    {
        value: 15,
        suffix: "k+",
        suffixClass: "",
        label: "Toys Shipped Daily",
        className: "blue",
    },
];

export const StatsList1 = ({ className }) => {
    const classes = useClassNames();
    return (
        <div className={classes("stats_list w-full mt-[2rem]", className)}>
            {stats.map((item, index) => (
                <ScrollReveal
                    direction="fade-up"
                    delay={0.2 + index * 0.2}
                    key={index}
                >
                    <div className={classes("stat_item", item.className)}>
                        <span className="counter_text">
                            <Counter count={item.value} delay={0.4} />
                            <span className={classes("suffix", item.suffixClass)}>
                                {item.suffix}
                            </span>
                        </span>
                        <p>{item.label}</p>
                    </div>
                </ScrollReveal>
            ))}
        </div>
    )
}


export const StatsList2 = ({ className }) => {
    const classes = useClassNames();
    return (
        <div className={classes("stats_list w-full mt-[2rem] style_two", className)}>
            {stats.map((item, index) => (
                <ScrollReveal
                    direction="fade-up"
                    delay={0.3 + index * 0.2}
                    key={index}
                >
                    <div className="stat_item_wrapper">
                        <Tilt maxTiltDegrees={8} parallaxStrength={9} lerpSpeed={0.05}>
                            <div className={classes("stat_item", item.className)}>
                                <span className="counter_text" data-tilt-z="150">
                                    <Counter count={item.value} delay={0.4} />
                                    <span className={classes("suffix", item.suffixClass)}>
                                        {item.suffix}
                                    </span>
                                </span>
                                <p data-tilt-z="150">{item.label}</p>
                            </div>
                        </Tilt>
                    </div>
                </ScrollReveal>
            ))}
        </div>
    )
}