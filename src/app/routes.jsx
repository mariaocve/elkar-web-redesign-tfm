import { createBrowserRouter } from 'react-router-dom'
import AppLayout from './AppLayout'
import Home from '../pages/Home'
import Catalog from '../pages/Catalog'
import Product from '../pages/Product'
import Cart from '../pages/Cart'

export const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            { path: '/', element: <Home /> },
            { path: '/catalogo', element: <Catalog /> },
            { path: '/producto/:id', element: <Product /> },
            { path: '/carrito', element: <Cart /> },
        ],
    },
])
