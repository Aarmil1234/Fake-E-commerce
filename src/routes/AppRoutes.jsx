import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Layout/Navbar";
import Home from "../pages/home";
import ProductDetail from "../pages/ProductDetails";
import Cart from "../pages/Cart";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}
