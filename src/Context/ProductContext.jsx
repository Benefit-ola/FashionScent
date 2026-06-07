import { createContext, useContext } from "react";
import products from "../data/Product";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const newArrivals = products.filter((p) => p.section === "new-arrivals");
  const bestSelling = products.filter((p) => p.section === "best-selling");

  // ── Gender sections ──────────────────────────────────
  const menProducts   = products.filter((p) => p.gender === "men");
  const womenProducts = products.filter((p) => p.gender === "women");
  const kidsProducts  = products.filter((p) => p.gender === "kids");

  return (
    <ProductContext.Provider
      value={{
        products,
        newArrivals,
        bestSelling,
        menProducts,
        womenProducts,
        kidsProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);