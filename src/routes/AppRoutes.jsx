import React, { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Cart from '../pages/Cart'
import CreateProduct from '../components/CreateProduct'
import {asyncGetProducts} from '../store/productAction'
import { useDispatch } from 'react-redux'

const AppRoutes = () => {

    const dispatch = useDispatch()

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

    useEffect(() => {
      dispatch(asyncGetProducts())
    }, [])
    

    return (
        <RouterProvider router={router}/>
    )
}

export default AppRoutes