import { Routes, Route, Navigate } from 'react-router-dom'

import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

import Home from './pages/Home'
import Product from './pages/Product'
import Catalog from './pages/Catalog'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Profile from './pages/Profile'
import OrderSuccess from './pages/OrderSuccess'

import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
    return (
        <>
            <Header />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/catalogo" element={<Catalog />} />
                    <Route path="/catalogo/:type" element={<Navigate to="/catalogo" replace />} />
                    <Route path="/producto/:id" element={<Product />} />

                    <Route path="/carrito" element={<Cart />} />
                    <Route path="/cart" element={<Navigate to="/carrito" replace />} />

                    <Route path="/checkout" element={<Checkout />} />

                    <Route path="/pedido-confirmado" element={<OrderSuccess />} />

                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/perfil"
                        element={
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>

            <Footer />
        </>
    )
}
