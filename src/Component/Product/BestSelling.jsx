
import { useProducts } from "../../Context/ProductContext";
import ProductCard from "./ProductCard";


const BestSelling = () => {
  const { bestSelling } = useProducts();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {bestSelling.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
};

export default BestSelling;