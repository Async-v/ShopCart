import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Cart from '../pages/Cart'
import CreateProduct from '../components/CreateProduct'

const AppRoutes = () => {

    const router = createBrowserRouter([
        {
            path: "/",
            element: <MainLayout />,
            children:[
                {
                    path: "",
                    element: <Home />
                }, 
                {
                    path: "cart",
                    element: <Cart />
                },
                {
                    path: "create-product",
                    element: <CreateProduct />
                }
            ]
        }
    ])

    return (
        <RouterProvider router={router}/>
    )
}

export default AppRoutes