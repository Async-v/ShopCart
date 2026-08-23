import React, { useCallback } from "react";
import { useGetProducts } from "../context/ProductsContext";
import { useNavigate } from "react-router";

const ProductCard = ({ product }) => {

    const { isCart, setIsCart, setIsUpdated } = useGetProducts()
    const { id, image, price, title, description } = product

    const present = isCart.some((item) => item.id == id)

    const navigate = useNavigate()

    const updateHandler = (product) => {
        setIsUpdated(product)
        return navigate("/create-product")
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">

            <div className="h-64 overflow-hidden bg-gray-100">
                <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                />
            </div>

            <div className="p-5">
                <div className="mb-2 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {title}
                    </h2>

                    <span className="text-lg font-bold text-gray-900">
                        ${price}
                    </span>
                </div>

                <p className="mb-5 text-sm leading-6 text-gray-500">
                    {description}
                </p>

                <button
                    disabled={present}
                    onClick={() => {
                        if (!present) {
                            setIsCart((prev) => [...prev, {...product, quantity: 1}])
                        }
                    }}
                    className={`w-full rounded-xl px-5 py-3 text-sm font-medium transition ${present
                        ? "cursor-not-allowed bg-gray-300 text-gray-500"
                        : "bg-black text-white hover:bg-gray-800"
                        }`}
                >
                    {present ? "Added to Cart" : "Add to Cart"}
                </button>
                <button 
                onClick={() => updateHandler(product)}
                className="w-full rounded-xl mt-5 px-5 py-3 text-sm font-medium transition bg-blue-800 text-white hover:bg-blue-500">
                    Update Product
                </button>
            </div>
        </div>
    );
};

export default React.memo(ProductCard);