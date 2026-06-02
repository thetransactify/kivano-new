import SectionTitle from "@/components/SectionTitle";
import EnquireSec from "./components/EnquireSec";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";

const TermsPage = () => {
    return (
        <>
            <section className="terms_note_sec">
                <div className="container">
                    <SectionTitle as="h2" title={"Terms and Conditions"} />
                    <ScrollReveal direction="fade-in" delay={0.4}>
                        <article className="article_box">
                            <p>
                                Kivano supplies products on a wholesale basis and all orders are subject to availability and confirmation. Prices may change without prior notice and all payments must be completed before dispatch unless otherwise agreed. Delivery timelines are approximate and may vary due to stock or transport conditions. Kivano is not responsible for delays caused by third-party shipping, customs, or events beyond our control. Customers must inspect goods upon delivery. Any damaged, defective, or incorrect items must be reported within 7 days. Returns or replacements are accepted only with prior approval and products must be unused and in original packaging. All product images, descriptions, and specifications are provided as accurately as possible, but slight variations may occur. All Kivano branding, designs and content remain the property of Kivano and may not be used without permission. Kivano is not liable for indirect or consequential loss, and our maximum liability is limited to the value of the order placed. By placing an order, you agree to these Terms & Conditions.
                            </p>
                        </article>
                    </ScrollReveal>
                </div>
            </section>

            <section className="terms_note_sec !pt-0">
                <div className="container">
                    <SectionTitle as="h2" title={"Privacy Policy"} />

                    <ScrollReveal direction="fade-in" delay={0.4}>
                        <article className="article_box">
                            <p>
                                Kivano values your privacy and is committed to protecting any information you share with us. We collect basic business and contact details such as your name, company name, phone number, email address, shipping address, and order information to process purchases, provide support, and improve our services. Your information is used only for order processing, communication, delivery, and customer support. We do not sell, rent, or share your personal information with third parties except when required for payment processing, shipping, legal obligations, or trusted service providers working on our behalf. Kivano takes reasonable measures to protect your information from unauthorized access, misuse, or disclosure. By using our services or placing an order, you agree to this Privacy Policy. Kivano may update this policy from time to time without prior notice.
                            </p>
                        </article>
                    </ScrollReveal>
                </div>
            </section>

            <EnquireSec />
        </>
    );
};

export default TermsPage;
