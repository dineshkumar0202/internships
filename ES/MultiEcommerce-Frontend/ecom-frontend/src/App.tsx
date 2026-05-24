import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './Pages/Landing'
import Login from './Pages/Logins/Login'
import ProtectedRoute from './Pages/Config/ProtectedRoute'

// User pages
import HomeB2C from './Pages/Pages/HomeB2C'
import B2B from './Pages/Pages/B2B'
import QCommerce from './Pages/Pages/QCommerce'
import C2C from './Pages/Pages/C2C'
import Services from './Pages/Pages/Services'

import Cart from './Pages/Usermanagement/Cart'
import Wishlist from './Pages/Usermanagement/Wishlist'
import Checkout from './Pages/Usermanagement/Checkout'
import Orders from './Pages/Usermanagement/Orders'
import Profile from './Pages/Usermanagement/Profile'

// Admin pages
import AdminDashboard from './Components/SpecifiedComponents/Admin/AdminDashboard'
import AdminOrders from './Components/SpecifiedComponents/Admin/AdminOrders'
import AdminProducts from './Components/SpecifiedComponents/Admin/AdminProducts'
import AdminUsers from './Components/SpecifiedComponents/Admin/AdminUsers'
import AdminCharts from './Components/SpecifiedComponents/Admin/AdminCharts'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/home"
        element={
          <ProtectedRoute allow={['user', 'admin']}>
            <HomeB2C />
          </ProtectedRoute>
        }
      />

      <Route
        path="/b2b"
        element={
          <ProtectedRoute allow={['user', 'admin']}>
            <B2B />
          </ProtectedRoute>
        }
      />

      <Route
        path="/qcommerce"
        element={
          <ProtectedRoute allow={['user', 'admin']}>
            <QCommerce />
          </ProtectedRoute>
        }
      />

      <Route
        path="/c2c"
        element={
          <ProtectedRoute allow={['user', 'admin']}>
            <C2C />
          </ProtectedRoute>
        }
      />

      <Route
        path="/services"
        element={
          <ProtectedRoute allow={['user', 'admin']}>
            <Services />
          </ProtectedRoute>
        }
      />

      <Route
        path="/cart"
        element={
          <ProtectedRoute allow={['user', 'admin']}>
            <Cart />
          </ProtectedRoute>
        }
      />
      <Route
        path="/wishlist"
        element={
          <ProtectedRoute allow={['user', 'admin']}>
            <Wishlist />
          </ProtectedRoute>
        }
      />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute allow={['user', 'admin']}>
            <Checkout />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute allow={['user', 'admin']}>
            <Orders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute allow={['user', 'admin']}>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* Admin routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allow={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/orders"
        element={
          <ProtectedRoute allow={['admin']}>
            <AdminOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
          <ProtectedRoute allow={['admin']}>
            <AdminProducts />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allow={['admin']}>
            <AdminUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/charts"
        element={
          <ProtectedRoute allow={['admin']}>
            <AdminCharts />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
