import React from "react";

const CartItem = ({ product, setIsCart }) => {

    const removeItemHandler = (id) => {

        setIsCart((prev) => prev.filter((item => item.id != id)))

    }

    const increamentQuantity = (id) => {
        setIsCart((prev) => prev.map((item) => item.id == id ? { ...item, quantity: item.quantity + 1 } : item))
    }

    const decreamentQuantity = (id) => {
        setIsCart((prev) =>
            prev
                .filter((item) => !(item.id === id && item.quantity === 1))
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
        );
    };

    return (
        <div className="flex flex-col gap-5 border-b border-gray-200 py-6 sm:flex-row sm:items-center">

            {/* Image */}
            <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover"
                />
            </div>

            {/* Product Info */}
            <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">
                    {product.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    {product.description}
                </p>

                <p className="mt-2 font-semibold text-gray-900">
                    ${product.price}
                </p>
            </div>

            {/* Quantity */}
            <div className="flex items-center rounded-xl border border-gray-200">
                <button onClick={() => decreamentQuantity(product.id)} className="px-4 py-2 text-lg text-gray-600 hover:bg-gray-100">
                    −
                </button>

                <span className="px-4 py-2 text-sm font-medium">
                    {product.quantity}
                </span>

                <button
                    onClick={() => increamentQuantity(product.id)}
                    className="px-4 py-2 text-lg text-gray-600 hover:bg-gray-100">
                    +
                </button>
            </div>

            {/* Remove */}
            <button onClick={() => removeItemHandler(product.id)} className="text-sm font-medium text-red-500 hover:text-red-600">
                Remove
            </button>

        </div>
    );
};

export default CartItem;