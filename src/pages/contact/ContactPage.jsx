import { StarTypeTwo } from "@/components/Stars";
import PageHeader from "../components/PageHeader";
import EnquireSec from "../components/EnquireSec";
import { useClassNames } from "@/hooks/useClassNames";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";

const contactData = [
    {
        id: 1,
        title: "Call Us",
        icon: "/icons/phone-2.png",
        color: "blue",
        content: (
            <a
                href="tel:+918450976667"
                aria-label="Call us at +91 84509 76667"
                title="Call +91 84509 76667"
            >
                +91-845-097-6667
            </a>
        ),
    },
    {
        id: 2,
        title: "Email Us",
        icon: "/icons/email-2.png",
        color: "yellow",
        content: (
            <a
                href="mailto:sales@kivanotoys.in"
                aria-label="Send email to sales@kivanotoys.in"
                title="Email sales@kivanotoys.in"
            >
                sales@kivanotoys.in
            </a>
        ),
    },
    {
        id: 3,
        title: "Visit Us",
        icon: "/icons/location-2.png",
        color: "red",
        content: (
            <address aria-label="Office address">
                Electra Enterprise LLP 207-210,
                2nd Floor, A Wing, Panchshil Plaza,
                Hughes Road, Mumbai 400007,
                Maharashtra.
            </address>
        ),
    },
];


const ContactPage = () => {
    const classes = useClassNames();
    return (
        <>
            <PageHeader
                pageTitle={"We’d love to <br/> here from you"}
                description={
                    <>
                        have questions, need more information, or want <br /> to partner
                        with us? We’re just a message away.
                    </>
                }
                starsChildren={
                    <>
                        <StarTypeTwo className="star-left-top" />
                    </>
                }
            />

            <section className="contact_sec !pt-0">
                <div className="container">
                    <ScrollReveal direction="clip-scale-out-downward">
                        <div className="contact_cards_box w-full flex">
                            {contactData.map((item, index) => (
                                <ScrollReveal key={index} delay={0.4 + index * 0.4} direction="fade-up" offset={30}>
                                    <div className={classes("contact_item", item.color)}>
                                        <div className={classes("icon_wrapper", item.color)}>
                                            <span
                                                className="icon"
                                                aria-hidden="true"
                                                style={{
                                                    maskImage: `url(${item.icon})`,
                                                    WebkitMaskImage: `url(${item.icon})`,
                                                }}
                                            />
                                        </div>

                                        <h3 className="item_title">{item.title}</h3>
                                        <span className="item_underline"></span>

                                        <div className="content">{item.content}</div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="map_sec">
                <div className="container">
                    <div className="w-full rounded-[clamp(1rem,1.5vw,1.5rem)] overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120692.0157866045!2d72.76790864490201!3d19.036217411392933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8a95ca4d2e1%3A0x59add255aaf33420!2sElectra%20Enterprise%20Llp!5e0!3m2!1sen!2sin!4v1777882684162!5m2!1sen!2sin"
                            className="w-full h-[clamp(18rem,33vw,33rem)] border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            </section>

            <EnquireSec />
        </>
    );
};

export default ContactPage;
