import { Activity, useState } from "react";
import PageHeader from "../components/PageHeader";
import { StarTypeTwo } from "@/components/Stars";
import EnquireSec from "../components/EnquireSec";
import CartProductCard from "./components/CartProductCard";
import TransitionLink from "@/components/TransitionLink";

const initialCartProducts = [
    {
        id: 1,
        productTitle: "KVN-9999 (GoKart)",
        thumbnail: "/images/products/product_image.jpg",
        series: "Block Series",
        quantity: 1,
    },
    {
        id: 2,
        productTitle: "KVN-8888 (Sports Car)",
        thumbnail: "/images/products/product_image.jpg",
        series: "Truck Series",
        quantity: 2,
    },
];

const CartPage = () => {
    const [cartProducts, setCartProducts] = useState(initialCartProducts);

    const increaseQuantity = (id) => {
        setCartProducts((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity + 1,
                    }
                    : item,
            ),
        );
    };

    const decreaseQuantity = (id) => {
        setCartProducts((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity: Math.max(1, item.quantity - 1),
                    }
                    : item,
            ),
        );
    };

    const removeProduct = (id) => {
        setCartProducts((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <>
            <PageHeader
                pageTitle={"Your Cart"}
                description={
                    <>
                        These are the products you enquired about.
                        <br />
                        Please verify the list along with the required quantities.
                    </>
                }
                starsChildren={
                    <>
                        <StarTypeTwo className="star-left-top" />
                    </>
                }
            >
                <p className="text-[clamp(0.85rem,0.95vw,0.95rem)] text-[#ffbf47] text-center">
                    <span className="font-semibold">Note:</span> Please note: All items
                    are subject to stock availability, and this enquiry does not confirm
                    an order.
                </p>
            </PageHeader>

            <section className="cart_products_sec !pt-0">
                <div className="container">
                    <Activity mode={cartProducts.length > 0 ? "visible" : "hidden"}>
                        <div className="cart_products_wrapper">
                            {cartProducts.map((item, index) => (
                                <CartProductCard
                                    key={index}
                                    itemIndex={index}
                                    item={item}
                                    onIncrease={increaseQuantity}
                                    onDecrease={decreaseQuantity}
                                    onRemove={removeProduct}
                                />
                            ))}
                        </div>
                    </Activity>

                    <Activity mode={cartProducts.length === 0 ? "visible" : "hidden"}>
                        <div className="empty_cart_wrapper">
                            <h2 className="empty_title">Your enquiry cart is empty</h2>

                            <p className="empty_text">
                                Looks like you haven’t added any products yet.
                            </p>

                            <TransitionLink href="/products" className="browse_products_btn">
                                Browse Products
                            </TransitionLink>
                        </div>
                    </Activity>
                </div>
            </section>

            <EnquireSec />
        </>
    );
};

export default CartPage;
