import { useState } from "react";
import { useParams } from "react-router";
import TestimonialSec from "../components/TestimonialSec";
import WhyUsSec from "../home/components/WhyUsSec";
import { getProductBySlug, getRelatedProducts } from "@/utils/fetchData";
import ParallaxWrapper from "@/components/Parallax/ParallaxWrapper";
import Image from "@/components/Image";
import ProductDetailsContent from "./components/ProductDetailsContent";
import RelatedProductsSec from "./components/RelatedProductsSec";

const ProductDetails = () => {
    const { slug } = useParams();

    const [quantity, setQuantity] = useState(1);
    const [wishlisted, setWishlisted] = useState(false);
    const product = getProductBySlug(slug);

    const relatedProducts = getRelatedProducts(
        product.relatedProducts
    );

    if (!product) {
        return <div>Product not found</div>;
    }

    const increaseQuantity = () => {
        setQuantity((prev) => prev + 1);
    };

    const resetQuantity = () => {
        setQuantity(1);
    };

    const decreaseQuantity = () => {
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    };

    return (
        <>
            <ProductDetailsContent
                product={product}
                quantity={quantity}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                resetQuantity={resetQuantity}
                wishlisted={wishlisted}
                setWishlisted={setWishlisted}
            />

            <section className="!pt-0">
                <div className="container">
                    <div className="image_wrapper relative w-full min-h-[280px] aspect-[3/1.5] rounded-[clamp(14px,2vw,2rem)] overflow-hidden">
                        <ParallaxWrapper offset={10}>
                            <Image
                                src={"/images/product_banner.jpg"}
                                alt=""
                                className="w-full h-full object-cover"
                            />
                        </ParallaxWrapper>
                    </div>
                </div>
            </section>

            <section className="made_in_india_sec">
                <div className="container">
                    <div className="inner_wrapper">
                        <div className="highlight_item">
                            <div className="image_wrapper white_color">
                                <Image
                                    src="/images/india-map.png"
                                    alt="Made for India"
                                />
                            </div>

                            <p>
                                Made For India
                            </p>
                        </div>

                        <div className="highlight_item">
                            <div className="image_wrapper">
                                <Image
                                    src="/images/makeinindia.png"
                                    alt="Make in India"
                                />
                            </div>

                            <p>
                                Made In India
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <RelatedProductsSec
                products={relatedProducts}
            />

            <WhyUsSec />
            <TestimonialSec />
        </>
    );
};

export default ProductDetails;
