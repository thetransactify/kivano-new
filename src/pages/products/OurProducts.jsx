import { StarTypeTwo } from "@/components/Stars";
import PageHeader from "../components/PageHeader";
import TestimonialSec from "../components/TestimonialSec";
import ProductCategoriesList from "./components/ProductCategoriesList";
import { getAllCategories, getAllDollSeries } from "@/utils/fetchData";
import DollSeriesList from "./components/DollSeriesList";

const OurProducts = () => {
    const productCategories = getAllCategories();
    const dollSeries = getAllDollSeries();
    return (
        <>
            <PageHeader
                pageTitle={"Our Products"}
                starsChildren={
                    <>
                        <StarTypeTwo className="star-left-top" />
                    </>
                }
            />

            <section className="categories_sec !pt-0">
                <div className="container">
                    <ProductCategoriesList
                        data={productCategories}
                        className={"lg:mt-[2rem]"}
                    />

                    <DollSeriesList data={dollSeries} className="mt-[7rem]" />
                </div>
            </section>

            <TestimonialSec />
        </>
    );
};

export default OurProducts;
