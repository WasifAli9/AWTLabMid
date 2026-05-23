import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import AdminDeliveries from "./pages/admin/AdminDeliveries.jsx";
import AdminOrders from "./pages/admin/AdminOrders.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import CustomerCatalog from "./pages/customer/CustomerCatalog.jsx";
import CustomerOrders from "./pages/customer/CustomerOrders.jsx";
import CustomerProfile from "./pages/customer/CustomerProfile.jsx";
import DriverDeliveries from "./pages/driver/DriverDeliveries.jsx";
import SupplierDepots from "./pages/supplier/SupplierDepots.jsx";
import SupplierOrders from "./pages/supplier/SupplierOrders.jsx";
import SupplierProducts from "./pages/supplier/SupplierProducts.jsx";

function RootRedirect() {
  const { isAuthenticated, user } = useAuth();
  return <Navigate to={isAuthenticated ? `/${user.role}` : "/login"} replace />;
}

function AppShell({ children }) {
  const { pathname } = useLocation();
  const isAuthPage = pathname === "/login" || pathname === "/register";
  return (
    <>
      <Navbar />
      <main className={isAuthPage ? "main main--auth" : "main"}>{children}</main>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="easyfuel-ui-theme">
      <AuthProvider>
        <BrowserRouter>
          <AppShell>
            <Routes>
              <Route path="/" element={<RootRedirect />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route
                path="/customer"
                element={
                  <ProtectedRoute allowedRoles={["customer"]}>
                    <CustomerCatalog />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customer/orders"
                element={
                  <ProtectedRoute allowedRoles={["customer"]}>
                    <CustomerOrders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customer/profile"
                element={
                  <ProtectedRoute allowedRoles={["customer"]}>
                    <CustomerProfile />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/supplier"
                element={
                  <ProtectedRoute allowedRoles={["supplier"]}>
                    <SupplierProducts />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/supplier/depots"
                element={
                  <ProtectedRoute allowedRoles={["supplier"]}>
                    <SupplierDepots />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/supplier/orders"
                element={
                  <ProtectedRoute allowedRoles={["supplier"]}>
                    <SupplierOrders />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/driver"
                element={
                  <ProtectedRoute allowedRoles={["driver"]}>
                    <DriverDeliveries />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminUsers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/orders"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminOrders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/deliveries"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminDeliveries />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </AppShell>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
