import { ProductCategoryCard } from "./ProductCard";
import { useClassNames } from "@/hooks/useClassNames";

const ProductCategoriesList = ({
    data = [],
    className,
}) => {
    const classes = useClassNames();

    if (!data?.length) return null;

    return (
        <div className={classes("categories_list", className)}>
            {data.map((item, index) => (
                <ProductCategoryCard
                    key={index}
                    item={item}
                    index={index}
                />
            ))}
        </div>
    );
};

export default ProductCategoriesList;