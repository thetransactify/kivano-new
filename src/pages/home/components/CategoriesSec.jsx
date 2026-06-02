import SectionTitle from "@/components/SectionTitle";
import { dollSeries, productCategories } from "@/lib/data";
import ProductCategoriesList from "@/pages/products/components/ProductCategoriesList";
import DollSeriesList from "@/pages/products/components/DollSeriesList";

const CategoriesSec = () => {
    return (
        <section className="categories_sec !pt-0">
            <div className="container">
                <SectionTitle as="h2" title={"Product Categories"} />

                <ProductCategoriesList
                    data={productCategories}
                    className={"lg:mt-[2rem]"}
                />

                <DollSeriesList data={dollSeries} className="mt-[7rem]" />
            </div>
        </section>
    );
};

export default CategoriesSec;
