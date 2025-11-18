import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Normal User Pages
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Products from "./components/Products";
import Aboutus from "./pages/Aboutus";
import Conus from "./pages/conus";
import Application from "./pages/Application";
import ProductCart from "./pages/ProductCart";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// =======================
// ADMIN IMPORTS
// =======================
import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import Users from "./admin/pages/Users";
import ProductsAdmin from "./admin/pages/Products";

import AdminSidebar from "./admin/components/AdminSidebar";
import AdminHeader from "./admin/components/AdminHeader";

// =======================
// USER LAYOUTS
// =======================

function LayoutWrapper({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function NavbarOnlyWrapper({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}

// =======================
// ADMIN LAYOUT
// =======================

function AdminLayout({ children }) {
  return (
    <>
      <AdminSidebar />
      <AdminHeader />
      <div style={{ marginLeft: "220px", padding: "20px" }}>
        {children}
      </div>
    </>
  );
}

// =======================
// APP ROUTING
// =======================

export default function App() {
  return (
    <Router>
      <Routes>

        {/* Public User Routes */}
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Protected User Routes */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <LayoutWrapper>
                <Home />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <LayoutWrapper>
                <Products />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/aboutus"
          element={
            <ProtectedRoute>
              <LayoutWrapper>
                <Aboutus />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/conus"
          element={
            <ProtectedRoute>
              <LayoutWrapper>
                <Conus />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/application"
          element={
            <ProtectedRoute>
              <LayoutWrapper>
                <Application />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/productcart"
          element={
            <ProtectedRoute>
              <NavbarOnlyWrapper>
                <ProductCart />
              </NavbarOnlyWrapper>
            </ProtectedRoute>
          }
        />

        {/* ======================
            ADMIN ROUTES
        ====================== */}

        {/* Admin Login Page */}
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          }
        />

        {/* Manage Users */}
        <Route
          path="/admin/users"
          element={
            <AdminLayout>
              <Users />
            </AdminLayout>
          }
        />

        {/* Manage Products */}
        <Route
          path="/admin/products"
          element={
            <AdminLayout>
              <ProductsAdmin />
            </AdminLayout>
          }
        />

      </Routes>
    </Router>
  );
}
