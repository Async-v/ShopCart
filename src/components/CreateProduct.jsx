import React, { useState } from "react";
import { useGetProducts } from "../context/ProductsContext";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

const CreateProduct = () => {
    const { products, setProducts, isUpdated, setIsUpdated} = useGetProducts();
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: isUpdated || {
            title: "",
            description: "",
            price: "",
            image: "",
        }
    })

    const submitHandler = (data) => {

        if (!isUpdated) {

            data.id = Date.now()
            setProducts((prev) => [...prev, data])
            navigate("/")
        }
        else {
            setProducts((prev) =>
                prev.map((item) =>
                    item.id === isUpdated.id
                        ? {
                            ...item,
                            ...data,
                            id: isUpdated.id,
                        }
                        : item
                )
            );

            navigate("/")
            setIsUpdated(null)
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-10">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8">
                    <p className="text-sm font-medium uppercase tracking-widest text-gray-500">
                        Products
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-gray-900">
                        Create Product
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Add a new product to your store.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit(submitHandler)}
                    className="space-y-6 rounded-2xl bg-white p-6 shadow-sm"
                >
                    {/* Title */}
                    <div>
                        <label
                            htmlFor="title"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Product Title
                        </label>

                        <input
                            {...register("title")}
                            type="text"
                            name="title"
                            placeholder="Enter product title"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label
                            htmlFor="description"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Description
                        </label>

                        <textarea
                            {...register("description")}
                            name="description"
                            placeholder="Enter product description"
                            rows="5"
                            className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                        />
                    </div>

                    {/* Price */}
                    <div>
                        <label
                            htmlFor="price"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Price
                        </label>

                        <input
                            {...register("price")}
                            type="number"
                            name="price"
                            placeholder="Enter price"
                            min="0"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                        />
                    </div>

                    {/* Image */}
                    <div>
                        <label
                            htmlFor="image"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Image URL
                        </label>

                        <input
                            {...register("image")}
                            type="url"
                            name="image"
                            placeholder="https://example.com/image.jpg"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                        />
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full rounded-xl bg-black px-5 py-3 font-medium text-white transition hover:bg-gray-800"
                    >
                        {isUpdated ? "Update Product" : "Create Product"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateProduct;