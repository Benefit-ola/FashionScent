// StylePage.jsx
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useProducts } from "../Context/ProductContext";
import ProductCard from "../Component/Product/ProductCard";

const StylePage = () => {
  const { style } = useParams();
  const { products } = useProducts();

  const filtered = products.filter(
    (p) => p.style?.toLowerCase() === style?.toLowerCase()
  );

  const styleLabel = style
    ? style.charAt(0).toUpperCase() + style.slice(1)
    : "";

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">{styleLabel} Style</h1>
      <p className="text-gray-500 text-sm mb-8">
        {filtered.length} product{filtered.length !== 1 ? "s" : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-lg font-medium">No products found</p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-4 md:grid-cols-3 grid-cols-2">
          {filtered.map((product) => (
            <Link
              key={product.id}
              to={`/productdetail/${product.id}`}
              className="group"
            >
              <div className="transition-transform duration-300 group-hover:-translate-y-1">
                <ProductCard {...product} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default StylePage;