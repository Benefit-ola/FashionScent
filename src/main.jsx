import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css"; // <-- important
import { ProductProvider } from "./Context/ProductContext";
import { CartProvider } from "./Context/CartContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ProductProvider>
      <CartProvider>
      <App />
      </CartProvider>
    </ProductProvider>
  </BrowserRouter>
);