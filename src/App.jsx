import { Route, Routes } from "react-router-dom";
import "./App.css";
import Container from "./Component/Layout/Container/Container";
import HomePage from "./Pages/HomePage";
import CartPage from "./Pages/CartPage";

import ProductDetails from "./Pages/ProductDetail/ProductDetail";
import { Toaster } from "react-hot-toast";
import NewArrivals from "./Component/Product/NewArrivals";
import CategoryPage from "./Pages/Categories/CategoryPage";
import MenPage from "./Pages/Categories/MenPage";
import WomenPage from "./Pages/Categories/WomenPage";
import KidsPage from "./Pages/Categories/KidsPage";
import BestSelling from "./Component/Product/BestSelling"
import StylePage from "./Pages/StylePage";
import ScrollToTop from "./Component/ScrollToTop";

function App() {
  return (
    <Container>
      <ScrollToTop />
      <Toaster />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/productdetail/:id" element={<ProductDetails />} />
        <Route path="/new-arrivals" element={<NewArrivals />} />
        <Route path="/best-selling" element={<BestSelling />} />
        <Route path="/style/:style" element={<StylePage />} />
        <Route path="/categories/:id" element={<CategoryPage />} />
        <Route path="/men"   element={<MenPage />} />
<Route path="/women" element={<WomenPage />} />
<Route path="/kids"  element={<KidsPage />} />
      </Routes>
    </Container>
  );
}

export default App;
