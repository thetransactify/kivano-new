import { useState } from "react";
import { useParams } from "react-router";
import PageHeader from "../components/PageHeader";
import { StarTypeTwo } from "@/components/Stars";
import { ProductItemCard } from "./components/ProductCard";
import { getProductsByCategory } from "@/utils/fetchData";
import { useClassNames } from "@/hooks/useClassNames";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";

const PRODUCTS_PER_LOAD = 8;

const ProductCategoryPage = () => {
    const classes = useClassNames();

    const { categorySlug } = useParams();

    const category = getProductsByCategory(categorySlug);

    const products = category?.products || [];

    const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_LOAD);

    const visibleProducts = products.slice(0, visibleCount);

    const isAllVisible = visibleCount >= products.length;

    const handleLoadMore = () => {
        setVisibleCount((prev) =>
            Math.min(prev + PRODUCTS_PER_LOAD, products.length),
        );
    };

    return (
        <>
            <PageHeader
                pageTitle={category?.categoryName}
                description={category?.description}
                starsChildren={<StarTypeTwo className="star-left-top" />}
            />

            <section className="category_products_sec !pt-0">
                <div className="container">
                    <ScrollReveal direction="fade-in" delay={0.1}>
                        <div className="products_wrapper w-full">
                            <div className="products_grid w-full">
                                {visibleProducts.map((item, index) => (
                                    <ProductItemCard key={item.slug} item={item} index={index % PRODUCTS_PER_LOAD} />
                                ))}
                            </div>

                            <div className="button_wrapper">
                                <button
                                    className={classes(
                                        "load_more_btn",
                                        isAllVisible && "pointer-events-none",
                                    )}
                                    onClick={handleLoadMore}
                                    disabled={isAllVisible}
                                >
                                    {isAllVisible ? "No More Products" : "View More"}
                                </button>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </>
    );
};

export default ProductCategoryPage;
