import React, { createContext, useContext, useState } from 'react'
import { useSelector } from 'react-redux'

const Products = createContext()

export const ProductsContext = ({ children }) => {

    const pros = useSelector((state => state))
    console.log(pros)
    const [products, setProducts] = useState([
        {
            id: 1,
            title: "Classic Watch",
            description: "A simple and elegant watch designed for everyday use.",
            price: 120,
            image:
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
        },
        {
            id: 2,
            title: "Leather Backpack",
            description: "Premium leather backpack with a clean and modern design.",
            price: 85,
            image:
                "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
        },
        {
            id: 3,
            title: "Running Shoes",
            description: "Lightweight and comfortable shoes for everyday running.",
            price: 95,
            image:
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
        },
        {
            id: 4,
            title: "Wireless Headphones",
            description: "Enjoy clear sound with comfortable wireless headphones.",
            price: 150,
            image:
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        },
        {
            id: 5,
            title: "Minimal Chair",
            description: "Modern chair with a simple design for your home or office.",
            price: 180,
            image:
                "https://images.unsplash.com/photo-1503602642458-232111445657",
        },
        {
            id: 6,
            title: "Sunglasses",
            description: "Classic sunglasses with a stylish and minimal frame.",
            price: 60,
            image:
                "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
        },
    ])
    const [isCart, setIsCart] = useState([])

    const [isUpdated, setIsUpdated] = useState(null)

    return (
        <Products.Provider value={{products, setProducts, isCart, setIsCart, isUpdated, setIsUpdated}}>{children}</Products.Provider>
    )
}

export const useGetProducts = () => useContext(Products)
