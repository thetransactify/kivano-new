import PageHeader from '../components/PageHeader'
import { StarTypeTwo } from '@/components/Stars'
import ProductCategoriesList from './components/ProductCategoriesList'
import DollSeriesList from './components/DollSeriesList'
import EnquireSec from '../components/EnquireSec'
import { getAllCategories, getAllDollSeries } from '@/utils/fetchData'

const ProductCategories = () => {
    const productCategories = getAllCategories();
    const dollSeries = getAllDollSeries();

    return (
        <>
            <PageHeader
                pageTitle={"Product Categories"}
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

            <EnquireSec/>
        </>
    );
}

export default ProductCategories