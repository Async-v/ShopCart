import React from "react";
import { NavLink } from "react-router";
import { useGetProducts } from "../context/ProductsContext";

const Navbar = () => {

    const { isCart } = useGetProducts()

    return (
        <nav className="border-b border-gray-200 bg-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                <h1 className="text-2xl font-bold text-gray-900">
                    ShopCart
                </h1>

                <div className="flex items-center gap-8">
                    <NavLink
                        to={"/"}
                        className="text-sm font-medium text-gray-700 transition hover:text-black"
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to={"/cart"}
                        className="relative text-sm font-medium text-gray-700 transition hover:text-black"
                    >
                        Cart

                        <span className="absolute -right-4 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
                            {isCart.length}
                        </span>
                    </NavLink>
                    <NavLink
                        to={"/create-product"}
                        className="text-sm font-medium ml-15 bg-black px-5 py-3.5 rounded-2xl text-white transition hover:text-gray-300"
                    >
                        Create Product
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;