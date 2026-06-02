import Image from "@/components/Image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import Tilt from "@/components/Tilt";
import TransitionLink from "@/components/TransitionLink";
import { useClassNames } from "@/hooks/useClassNames";
import useMobile from "@/hooks/useMobile";
import { useNavigate } from "react-router";

export const ProductCategoryCard = ({ item, index, triggerRef }) => {
    const classes = useClassNames();
    const isMobile = useMobile();

    let style = {};

    if (item.styleType === "style_three" && item.gradient) {
        const start = item.gradient.start;
        const end = item.gradient.end;

        style = {
            "--start": start,
            "--end": end,
            background: `linear-gradient(150deg, ${start} 10%, ${end} 100%)`,
        };
    }

    if (item.styleType === "style_two" && item.catColor) {
        style = { "--category-bg-color": item.catColor };
    }

    const CardContent = (
        <div className={classes("category_card", item.styleType)} style={style}>
            <div className="category_image" data-tilt-z="40">
                <Image src={item.image} alt="" />
            </div>

            <div className="card_content" data-tilt-z="30">
                <h3 className="title_text">{item.title}</h3>
                <p className="description">{item.description}</p>
            </div>
        </div>
    );

    return (
        <ScrollReveal direction="fade-up" delay={0.4 + index * 0.08} triggerRef={triggerRef} offset={isMobile ? 40 : 80}>
            <div className="card_wrapper">
                <TransitionLink href={`/products/categories/${item.slug}`}>
                    {isMobile ? CardContent : <Tilt className="card_tilt">{CardContent}</Tilt>}
                </TransitionLink>
            </div>
        </ScrollReveal>
    );
};

export const DollCard = ({ item, index, triggerRef }) => {
    const isMobile = useMobile();

    const CardContent = (
        <div className="category_card style_doll_srs">
            <div className="category_image" data-tilt-z="20">
                <Image src={item.image} alt="" />
            </div>

            <div className="card_content" data-tilt-z="20">
                <Image src={item.logo} alt="" className="text_logo" data-tilt-z="20" />

                <h3 className="title_text sr-only">{item.title}</h3>

                <p className="description">{item.description}</p>
            </div>
        </div>
    );

    return (
        <ScrollReveal direction="fade-up" offset={40} delay={index * 0.08} triggerRef={triggerRef}>
            <div className="card_wrapper">
                {isMobile ? CardContent : <Tilt className="card_tilt">{CardContent}</Tilt>}
            </div>
        </ScrollReveal>
    );
};

export const ProductItemCard = ({ item, index }) => {
    const navigate = useNavigate();

    const handleCartClick = (e) => {
        e.preventDefault();
        e.stopPropagation();

        navigate("/cart");
    };

    const CardContent = (
        <div className="product_item_card">
            <div className="image_wrapper">
                <Image
                    src={item.thumbnail}
                    alt={item.productTitle}
                    width={420}
                    height={420}
                />
            </div>

            <div className="card_content">
                <div data-tilt-z="20">
                    <h3 className="title_text">{item.productTitle}</h3>

                    <p className="description">{item.shortDescription}</p>
                </div>

                <div className="bottom_row">
                    <span className="price">₹ {item.price}</span>

                    <button className="add_cart_btn" onClick={handleCartClick}>
                        {/* <i className="fa-solid fa-cart-arrow-down"></i> */}
                        <i className="fa-solid fa-message-exclamation"></i>
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <ScrollReveal direction="fade-up" offset={40} delay={index * 0.08}>
            <div className="card_wrapper">
                <TransitionLink href={`/products/${item.slug}`}>
                    {CardContent}
                </TransitionLink>
            </div>
        </ScrollReveal>
    );
};

export const RelatedProductCard = ({ item, index, triggerRef }) => {
    const CardContent = (
        <div className="related_product_card">
            <TransitionLink href={`/products/${item.slug}`} className="image_wrapper" data-nav-height>
                <Image
                    src={item.thumbnail}
                    alt={item.productTitle}
                    width={420}
                    height={420}
                />
            </TransitionLink>

            <div className="card_content">
                {/* <h3 className="title_text">{item.productTitle}</h3> */}
                <TransitionLink href={`/products/${item.slug}`} className="view_btn">
                    View Details
                </TransitionLink>
            </div>
        </div>
    );

    return (
        <ScrollReveal direction="fade-up" offset={40} delay={index * 0.08} triggerRef={triggerRef}>
            <div className="card_wrapper">
                {CardContent}
            </div>
        </ScrollReveal>
    );
};
