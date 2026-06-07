import React, { useEffect, useState, useCallback } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { toast } from "react-hot-toast";
import RateReview from "../RateReview";
import { useProducts } from "../../Context/ProductContext";
import { useCart } from "../../Context/CartContext";
import { IoMdCheckmark } from "react-icons/io";

const RECOMMENDATION_LIMIT = 4;
const INFO_LIMIT = 150;

const StarRating = ({ rating }) => {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={
            star <= Math.round(rating) ? "text-yellow-400" : "text-gray-300"
          }
        >
          ★
        </span>
      ))}
      <span className="text-gray-500 text-sm ml-1">{rating}/5</span>
    </div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, isLoading } = useProducts();
  const { cartItems, addToCart, removeFromCart } = useCart();

  const [activeImage, setActiveImage] = useState("");
  const [activeTab, setActiveTab] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [readMore, setReadMore] = useState(false); // ← new

  // ── product derived BEFORE isInCart ───────────────────
  const product = products.find((item) => item.id === Number(id));

  const isInCart = cartItems.some(
    (item) =>
      item.id === product?.id &&
      item.size === selectedSize &&
      item.color === selectedColor,
  );

  // ── scroll to top on id change ─────────────────────────
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  // ── reset all selections on product change ─────────────
  useEffect(() => {
    if (product) {
      setActiveImage(product.images?.[0] || "");
      setSelectedColor(product.colors?.[0] || "");
      setSelectedSize(product.sizes?.[0] || "");
      setQuantity(1);
      setReadMore(false); // ← reset read more on product change
    }
  }, [product]);

  const handleCartToggle = useCallback(() => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    if (!selectedColor) {
      toast.error("Please select a color");
      return;
    }

    if (isInCart) {
      removeFromCart(product.id, selectedSize, selectedColor);
      toast.success("Removed from cart");
    } else {
      addToCart({
        id: product.id,
        name: product.text,
        price: product.price,
        image: activeImage || product.images?.[0],
        size: selectedSize,
        color: selectedColor,
        quantity,
      });
      toast.success("Added to cart ✓");
    }
  }, [
    isInCart,
    product,
    activeImage,
    selectedSize,
    selectedColor,
    quantity,
    addToCart,
    removeFromCart,
  ]);

  // ── loading ────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10 animate-pulse">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="bg-gray-200 rounded-2xl w-full max-w-[450px] aspect-square" />
          <div className="flex-1 space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-1/4" />
            <div className="h-6 bg-gray-200 rounded w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  // ── not found ──────────────────────────────────────────
  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold mb-4">Product Not Found</h2>
        <button
          onClick={() => navigate(-1)}
          className="text-sm underline text-gray-500"
        >
          Go back
        </button>
      </div>
    );
  }

  // ── recommendations ────────────────────────────────────
  const recommendedProducts = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.category === product.category ? -1 : 1;
      const bMatch = b.category === product.category ? -1 : 1;
      return aMatch - bMatch;
    })
    .slice(0, RECOMMENDATION_LIMIT);

  const hasImages = product.images?.length > 0;
  const isLong = product.information?.length > INFO_LIMIT;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-10">
      {" "}
      {/* ← fixed padding */}
      {/* ── Product Section ──────────────────────────────── */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Images */}
        <div className="grid md:grid-cols-[100px_1fr] gap-4 h-[500px]">
  <div className="flex md:flex-col gap-3">
    {product.images.map((img, i) => (
      <button
        key={i}
        onClick={() => setActiveImage(img)}
        className="flex-1 rounded-xl overflow-hidden"
      >
        <img
          src={img}
          alt=""
          className="w-full h-full object-cover"
        />
      </button>
    ))}
  </div>

  <div className="bg-gray-100 rounded-2xl overflow-hidden">
    <img
      src={activeImage}
      alt={product.text}
      className="w-full h-full object-contain"
    />
  </div>
</div>

        {/* Product Info */}
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-extrabold">
            {product.text}
          </h1>

          <div className="mt-3">
            <StarRating rating={product.rating} />
          </div>

          <div className="flex gap-3 mt-4 items-center">
            <span className="text-3xl font-bold">{product.price}</span>
            {product.oldPrice && (
              <span className="text-gray-400 line-through">
                {product.oldPrice}
              </span>
            )}
          </div>

          {/* ── Information with Read More ─────────────── */}
          <p className="text-gray-500 mt-5 leading-relaxed">
            {isLong && !readMore
              ? `${product.information.slice(0, INFO_LIMIT)}...`
              : product.information}
            {isLong && (
              <button
                onClick={() => setReadMore((v) => !v)}
                className="ml-2 text-black font-medium underline underline-offset-2 hover:opacity-70 transition text-sm"
              >
                {readMore ? "Read less" : "Read more"}
              </button>
            )}
          </p>

          <hr className="my-6" />

          {/* Colors */}
          {product.colors?.length > 0 && (
            <div>
              <h3 className="text-gray-500 mb-3">
                Select Colors{" "}
                <span className="text-black font-medium">{selectedColor}</span>
              </h3>
              <div className="flex gap-3">
                {product.colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Select color ${color}`}
                    aria-pressed={selectedColor === color}
                    className="relative w-10 h-10 rounded-full transition-transform hover:scale-110 flex items-center justify-center"
                    style={{ backgroundColor: color }}
                  >
                    {selectedColor === color && (
                      <span className="absolute inset-0 rounded-full ring-2 ring-offset-2 ring-black" />
                    )}
                    {selectedColor === color && (
                      <IoMdCheckmark className="text-white text-lg drop-shadow z-10" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          <hr className="my-6" />

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <div>
              <h3 className="text-gray-500 mb-3">Choose Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                    className={`px-5 py-2 rounded-full transition ${
                      selectedSize === size
                        ? "bg-black text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <hr className="my-6" />

          {/* Quantity + Cart Button */}
          <div className="flex flex-col md:flex-row gap-4">
            <div
              className="flex items-center gap-6 bg-gray-100 px-6 py-3 rounded-full"
              role="group"
              aria-label="Quantity"
            >
              <FaMinus
                className="cursor-pointer"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              />
              <span className="w-4 text-center">{quantity}</span>
              <FaPlus
                className="cursor-pointer"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              />
            </div>

            <button
              onClick={handleCartToggle}
              className={`px-8 py-4 rounded-full w-48 transition font-medium ${
                isInCart
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-black hover:bg-gray-800 text-white"
              }`}
            >
              {isInCart ? "Remove from Cart" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
      {/* ── Tabs ─────────────────────────────────────────── */}
      <div className="mt-16">
        <div className="flex justify-between gap-6 border-b pb-4">
          {[
            { id: 1, label: "Product Details" },
            { id: 2, label: "Rating & Reviews" },
            { id: 3, label: "FAQs" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={
                activeTab === tab.id
                  ? "font-bold border-b-2 border-black pb-2"
                  : "text-gray-500 hover:text-black transition"
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {activeTab === 1 && (
            <p className="text-gray-600 leading-relaxed">
              {product.information}
            </p>
          )}
          {activeTab === 2 && <RateReview productId={product.id} />}
          {activeTab === 3 && (
            <p className="text-gray-500">
              Frequently asked questions will appear here.
            </p>
          )}
        </div>
      </div>
      {/* ── Recommendations ──────────────────────────────── */}
      {recommendedProducts.length > 0 && (
        <div className="mt-20">
          <h2 className="text-center text-4xl font-bold mb-10">
            YOU MIGHT ALSO LIKE
          </h2>
          <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-6">
            {recommendedProducts.map((item) => (
              <Link
                key={item.id}
                to={`/productdetail/${item.id}`}
                className="group"
              >
                <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-square">
                  <img
                    src={item.images?.[0]}
                    alt={item.text}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-semibold mt-3 text-sm">{item.text}</h3>
                <StarRating rating={item.rating} />
                <p className="font-bold mt-1">{item.price}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
