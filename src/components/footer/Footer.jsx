import "./styles.scss"
import { useClassNames } from "@/hooks/useClassNames";
import TransitionLink from "../TransitionLink";
import Image from "../Image";

const menuItems = [
    { label: "Home", link: "/" },
    { label: "About Us", link: "/about-us" },
    { label: "Our Products", link: "/products" },
    { label: "Download Brochure", link: "/download-brochure" },
    { label: "Contact Us", link: "/contact-us" },
];

const socialItems = [
    { icon: "fa-x-twitter", link: "#" },
    { icon: "fa-facebook-f", link: "#" },
    { icon: "fa-instagram", link: "#" },
    { icon: "fa-linkedin-in", link: "#" },
];


const Footer = () => {
    const classes = useClassNames();

    return (
        <footer className="footer">
            <div className="footer_bg">
                <Image
                    src="/images/footer_bg.png"
                    alt="footer bg"
                />
            </div>

            <div className="footer_container">
                <div className="main_container w-full">
                    <div className="footer_logo">
                        <Image src="/images/logo.svg" width={400} height={280} alt="logo" />
                    </div>

                    <ul className="footer_menu">
                        {menuItems.map((item, index) => (
                            <li key={index} className="menu_item">
                                <TransitionLink href={item.link} className="menu_link">
                                    {item.label}
                                </TransitionLink>
                            </li>
                        ))}
                    </ul>

                    <div className="footer_social">
                        {socialItems.map((item, index) => (
                            <a
                                key={index}
                                href={item.link}
                                className={classes("social_item", item.className)}
                            >
                                <i className={`fa-brands ${item.icon}`}></i>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="footer_bottom w-full">
                    &copy; 2025 Kivano Toys. All Rights Reserved. A Verligte Product
                </div>
            </div>
        </footer>
    );
};

export default Footer;
