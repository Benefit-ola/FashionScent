import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

const ProductSection = ({
  title,
  products,
  viewAllLink,   // ← new prop e.g. "/new-arrivals"
  className = "",
}) => {
  return (
    <section className={`bg-gray-50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
            {title}
          </h2>
          <div className="mt-3 w-20 h-1 mx-auto bg-gradient-to-r from-black to-gray-400 rounded-full" />
          <p className="mt-4 text-gray-500 text-sm md:text-base">
            Discover our carefully selected products just for you
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-4 md:grid-cols-3 grid-cols-2">
          {products.map((product) => (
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

        {/* View All Button */}
        {viewAllLink && (
          <div className="mt-8 flex justify-center">
            <Link
              to={viewAllLink}
              className="
                px-10 py-3 rounded-full
                border border-gray-300
                text-gray-800 font-medium
                transition-all duration-300
                hover:border-black hover:text-black
                hover:shadow-lg
                active:scale-95
              "
            >
              View All Products
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};

export default ProductSection;