import { Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";

const Login                     = lazy(() => import("./features/Auth/Login"));
const Home                      = lazy(() => import("./features/Pages/Home/Home"));
const Customers                 = lazy(() => import("./features/Pages/Customers/Customers"));
const Settings                  = lazy(() => import("./features/Pages/Settings/Settings"));
const Products                  = lazy(() => import("./features/Pages/Product/Products"));
const Categories                = lazy(() => import("./features/Pages/Categories/Categories"));
const Orders                    = lazy(() => import("./features/Pages/Orders/Orders"));
const Banner                    = lazy(() => import("./features/Pages/Banner/Banner"));
const Discounts                 = lazy(() => import("./features/Pages/Discounts/Discounts"));
const Notifications             = lazy(() => import("./features/Pages/Notifications/Notifications"));
const Drivers                   = lazy(() => import("./features/Pages/Drivers/Drivers"));

import Layout from "./layout/DashboardLayout/Layout";
import Loading from "./shared/components/Loading";
import ProtectedRoute from "./routes/ProtectedRoute"; 
import UserDetails from "./features/Pages/Customers/components/UserDetails";

//app function
function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>

        <Route path="/login" element={<Login />} />

        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/"                     element={<Home />} />
          <Route path="/users"                element={<Customers />} />
          <Route path="/settings"             element={<Settings />} />
          <Route path="/categories"           element={<Categories />} />
          <Route path="/products"             element={<Products />} />
          <Route path="/orders"               element={<Orders />} />
          <Route path="/banners"              element={<Banner />} />
          <Route path="/discounts"            element={<Discounts />} />
          <Route path="/notifications"        element={<Notifications />} />
          <Route path="/drivers"              element={<Drivers />} />
          <Route path="/users/:id"            element={<UserDetails />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Suspense>
  );
}

export default App;