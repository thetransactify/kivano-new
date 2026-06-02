import { useRef } from "react";
import ProductGallery from "./ProductGallery";
import ProductAction from "./ProductAction";
import useHideGridBorders from "@/hooks/useHideGridBorders";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";

const ProductDetailsContent = ({
    product = {},
    quantity,
    increaseQuantity,
    decreaseQuantity,
    resetQuantity,
    wishlisted,
    setWishlisted
}) => {
    const gridRef = useRef(null);

    useHideGridBorders(gridRef, ".spec_item");

    return (
        <section className="product_details_sec">
            <div className="container">
                <div className="product_details_wrapper flex flex-col lg:flex-row gap-[clamp(2rem,3vw,4rem)]">
                    <ScrollReveal direction="fade-left">
                        <div className="gallery_col  w-full lg:w-[50%]">
                            <ProductGallery gallery={product.gallery} />
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="fade-right">
                        <div className="content_col w-full lg:w-[50%]">
                            <div className="sku_wrapper">
                                <span className="product_sku">{product.series}</span>

                                <button
                                    type="button"
                                    className={`wishlist_btn ${wishlisted ? "active" : ""}`}
                                    onClick={() => setWishlisted(prev => !prev)}
                                    aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                                >
                                    <i className={`fa-heart ${wishlisted ? "fa-solid" : "fa-regular"}`}></i>
                                </button>
                            </div>

                            <div className="title_wrapper">
                                <h1 className="product_title">{product.productTitle}</h1>

                                <div className="price_and_details">
                                    <h2 className="price">MRP - ₹{product.price}/-</h2>

                                    <span className="info_text">
                                        {product.perPiece && <>Per Piece &#92;</>} {product.carton}
                                    </span>
                                </div>
                            </div>

                            <div className="desc_wrapper">
                                <h3 className="desc_title">Description</h3>

                                <div
                                    className="desc_content"
                                    dangerouslySetInnerHTML={{
                                        __html: product.description,
                                    }}
                                />
                            </div>

                            <div className="specs_wrapper">
                                <ul className="specs_grid" ref={gridRef}>
                                    {product.specifications.map((item, index) => (
                                        <li className="spec_item" key={index}>
                                            <span className="label">{item.label}</span>

                                            <span className="value">{item.value}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <ProductAction
                                quantity={quantity}
                                increaseQuantity={increaseQuantity}
                                decreaseQuantity={decreaseQuantity}
                                resetQuantity={resetQuantity}
                            />
                        </div>
                    </ScrollReveal>

                </div>
            </div>
        </section>
    );
};

export default ProductDetailsContent;
