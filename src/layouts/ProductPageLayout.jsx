import { Outlet } from "react-router";

const ProductPageLayout = () => {
    return (
        <div className="product_layout">
            <Outlet />
        </div>
    )
}

export default ProductPageLayout;