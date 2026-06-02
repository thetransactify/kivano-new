import { dollSeries, productCategories } from "@/lib/data";
import { products } from "@/lib/products";

const generateSlug = (text) => {
    return text
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]+/g, "");
};


export const getAllProducts = () => {
    return products;
};

export const getAllProductsWithCategories = () => {
    return productCategories.map((category) => {
        const categoryProducts = products.filter(
            (item) =>
                item.category.slug ===
                category.slug
        );

        return {
            categoryName: category.title,
            description: category.description,
            categorySlug: category.slug,
            products: categoryProducts,
        };
    });
};

export const getProductBySlug = (slug) => {
    if (!slug) return null;

    return (
        products.find(
            (item) => item.slug.toLowerCase() === slug.toLowerCase()
        ) || null
    );
};

export const getProductsByCategory = (slug) => {
    const category = productCategories.find(
        (item) => generateSlug(item.title) === slug
    );

    if (!category) return null;

    const categoryProducts = products.filter(
        (item) => item.category.slug === slug
    );

    return {
        categoryName: category.title,
        description: category.description,
        categorySlug: slug,
        products: categoryProducts,
    };
};

export const getRelatedProducts = (slugs = []) => {
    if (!slugs?.length) return [];

    return products.filter((item) =>
        slugs.includes(item.slug)
    );
};


export const getAllCategories = () => {
    return productCategories;
};

export const getAllDollSeries = () => {
    return dollSeries;
};