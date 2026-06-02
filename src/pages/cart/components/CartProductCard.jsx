import Image from "@/components/Image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";

const CartProductCard = ({ item, onIncrease, onDecrease, onRemove, itemIndex }) => {
    const { id, productTitle, thumbnail, series, quantity } = item;

    return (
        <ScrollReveal direction="fade-up" delay={itemIndex * 0.07}>
            <div className="card_wrapper">
                <div className="cart_product_card">
                    <div className="image_wrapper">
                        <Image
                            src={thumbnail}
                            alt={productTitle}
                            width={420}
                            height={420}
                        />
                    </div>

                    <div className="cart_product_content">
                        <span className="product_series">
                            {series}
                        </span>

                        <h2 className="product_title">
                            {productTitle}
                        </h2>

                        <div className="product_action_wrapper">
                            <div className="quantity_counter">
                                <button
                                    type="button"
                                    className="counter_btn"
                                    onClick={() => onDecrease(id)}
                                    disabled={quantity <= 1}
                                >
                                    <i className="fa-solid fa-minus"></i>
                                </button>

                                <span className="count">
                                    {quantity}
                                </span>

                                <button
                                    type="button"
                                    className="counter_btn"
                                    onClick={() => onIncrease(id)}
                                >
                                    <i className="fa-solid fa-plus"></i>
                                </button>
                            </div>

                            <button
                                type="button"
                                className="remove_btn"
                                onClick={() => onRemove(id)}
                            >
                                <i className="fa-regular fa-trash-can"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ScrollReveal>

    );
};

export default CartProductCard;
