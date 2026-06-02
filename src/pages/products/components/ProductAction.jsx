

const ProductAction = ({
    quantity,
    increaseQuantity,
    decreaseQuantity,
    resetQuantity
}) => {
    return (
        <div className="product_action_wrapper">
            <div className="quantity_counter">
                <button
                    type="button"
                    className="counter_btn"
                    onClick={decreaseQuantity}
                >
                    <i className="fa-solid fa-minus"></i>
                </button>

                <span className="count">
                    {quantity}
                </span>

                <button
                    type="button"
                    className="counter_btn"
                    onClick={increaseQuantity}
                >
                    <i className="fa-solid fa-plus"></i>
                </button>
            </div>

            <button
                type="button"
                className="enquiry_btn"
            >
                Add to Enquiry
            </button>

            <button type="button" disabled={quantity <= 1} className="reset_btn" onClick={resetQuantity}>
                <i className="fa-solid fa-rotate-left"></i>
            </button>
        </div>
    );
};

export default ProductAction;