import { useEffect, useRef } from "react";
import EnquireForm from "@/components/forms/EnquireForm";
import Image from "@/components/Image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import SectionTitle from "@/components/SectionTitle";
import { StarTypeTwo } from "@/components/Stars";
import { useClassNames } from "@/hooks/useClassNames";
import useMobile from "@/hooks/useMobile";
import gsap from "gsap";

const EnquireSec = ({ sectionClassName, secTitle = "Enquiry Details" }) => {
    const classes = useClassNames();

    const isMobile = useMobile();

    const wrapperRef = useRef(null);
    const overlayRef = useRef(null);
    const modalRef = useRef(null);

    useEffect(() => {
        if (!wrapperRef.current || !overlayRef.current || !modalRef.current) return;
        gsap.set(wrapperRef.current, {
            pointerEvents: "none",
            opacity: 0,
            visibility: "hidden",
        });

        gsap.set(overlayRef.current, { opacity: 0 });
        gsap.set(modalRef.current, { y: "100%" });
    }, [isMobile]);

    const openModal = () => {
        if (!wrapperRef.current || !overlayRef.current || !modalRef.current) return;
        gsap.killTweensOf([
            wrapperRef.current,
            overlayRef.current,
            modalRef.current,
        ]);

        gsap.set(wrapperRef.current, {
            pointerEvents: "auto",
            opacity: 1,
            visibility: "visible",
        });

        gsap
            .timeline()
            .to(overlayRef.current, {
                opacity: 1,
                duration: 0.3,
                ease: "power2.out",
            })
            .to(
                modalRef.current,
                {
                    y: "0%",
                    duration: 0.55,
                    ease: "power4.out",
                },
                "-=0.15",
            );
    };

    const closeModal = () => {
        if (!wrapperRef.current || !overlayRef.current || !modalRef.current) return;
        gsap
            .timeline({
                onComplete: () =>
                    gsap.set(wrapperRef.current, { pointerEvents: "none" }),
            })
            .to(modalRef.current, { y: "100%", duration: 0.45, ease: "power3.in" })
            .to(
                overlayRef.current,
                { opacity: 0, duration: 0.3, ease: "power2.in" },
                "-=0.3",
            );
    };

    return (
        <>
            <section className={classes("enquire_sec", sectionClassName)}>
                <div className="container">
                    {secTitle && <SectionTitle title={secTitle} />}

                    <div className="enquire_box flex flex-col md:flex-row">
                        <div className="left_wrapper w-full md:w-[40%]">
                            <ScrollReveal direction="fade-left">
                                <div className="character_img">
                                    <Image src={"/images/character_4.png"} />
                                </div>
                            </ScrollReveal>
                        </div>

                        <div className="right_wrapper w-full md:w-[60%]">
                            <h3 className="form_title">
                                Share Your <br /> Contact Details
                            </h3>

                            <EnquireForm />
                        </div>
                    </div>
                </div>

                <StarTypeTwo className="star-left-top bottom-[0%] right-[8%] !left-auto" />
            </section>

            {isMobile && (
                <>
                    <button
                        onClick={openModal}
                        className="contact_floating_btn"
                        aria-label="Open Enquire Form"
                    >
                        <span
                            className="icon"
                            style={{
                                maskImage: `url(/icons/info.png)`,
                                WebkitMaskImage: `url(/icons/info.png)`,
                            }}
                        />
                    </button>

                    <div ref={wrapperRef} className="contact_modal_wrapper">
                        <div
                            ref={overlayRef}
                            className="modal_overlay"
                            onClick={closeModal}
                        />

                        <div ref={modalRef} className="relative w-full contact_modal">
                            <button
                                onClick={closeModal}
                                aria-label="Close modal"
                                className="close_button"
                            >
                                <i className="fa-regular fa-chevron-up"></i>
                            </button>

                            <div className="modal_inner">
                                {/* <p>Enquire Now</p> */}
                                <h3 className="title_text">
                                    Share Your <br /> Contact Details
                                </h3>
                                <EnquireForm />
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

export default EnquireSec;
