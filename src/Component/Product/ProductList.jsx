import ProductSection from "./ProductSection";
import { useProducts } from "../../Context/ProductContext";

const ProductList = () => {
  const { newArrivals, bestSelling } = useProducts();

  return (
    <>
      <ProductSection
        title="NEW ARRIVALS"
        products={newArrivals}
        viewAllLink="/new-arrivals"
        className="pt-20 pb-10"
      />

      <hr className="max-w-7xl mx-auto border-gray-200" />

      <ProductSection
        title="BEST SELLING"
        products={bestSelling}
        viewAllLink="/best-selling"
        className="pt-10 pb-15"
      />
    </>
  );
};

export default ProductList;