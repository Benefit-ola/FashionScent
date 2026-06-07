import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoIosArrowDown, IoIosArrowForward, IoIosArrowUp } from "react-icons/io";
import { IoMdCheckmark } from "react-icons/io";
import { TbListDetails } from "react-icons/tb";
import { useProducts } from "../../Context/ProductContext";
import PriceFilter from "../../Component/PriceFilter";


const COLORS = [
  { label: "Green",  value: "#00C12B" },
  { label: "Red",    value: "#F50606" },
  { label: "Yellow", value: "#F5DD06" },
  { label: "Orange", value: "#F57906" },
  { label: "Cyan",   value: "#06CAF5" },
  { label: "Blue",   value: "#063AF5" },
  { label: "Purple", value: "#7D06F5" },
  { label: "Pink",   value: "#F506A4" },
  { label: "White",  value: "#FFFFFF" },
  { label: "Black",  value: "#000000" },
];

// Sizes per gender
const SIZE_MAP = {
  men:   ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large"],
  women: ["X-Small", "Small", "Medium", "Large", "X-Large"],
  kids:  ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
};

// Categories per gender
const CATEGORY_MAP = {
  men:   ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"],
  women: ["T-shirts", "Dresses", "Pants", "Hoodie", "Shorts"],
  kids:  ["T-shirts", "Tops", "Pants", "Dresses", "Caps"],
};

const DRESS_STYLES = ["Casual", "Formal", "Party", "Gym"];
const SORT_OPTIONS = ["Most Popular", "Newest", "Price: Low to High", "Price: High to Low"];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5 text-yellow-400 text-sm justify-center">
    {[1, 2, 3, 4, 5].map((s) => (
      <span key={s}>{s <= Math.round(rating) ? "★" : "☆"}</span>
    ))}
  </div>
);

const CategoryPage = ({gender}) => {
  // ── gender comes from the route e.g. /men /women /kids ──
  
  const { products } = useProducts();

  const genderKey     = gender || "men";
  const SIZES         = SIZE_MAP[genderKey]     || SIZE_MAP.men;
  const CATEGORIES    = CATEGORY_MAP[genderKey] || CATEGORY_MAP.men;

  // ── Filter state ───────────────────────────────────────
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  const [sortBy, setSortBy]                     = useState("Most Popular");
  const [showSortMenu, setShowSortMenu]         = useState(false);

  // ── Sidebar collapse ───────────────────────────────────
  const [showColors, setShowColors] = useState(true);
  const [showSizes, setShowSizes]   = useState(true);
  const [showStyles, setShowStyles] = useState(true);

  // ── Pending filters ────────────────────────────────────
  const [pendingColors, setPendingColors] = useState([]);
  const [pendingSizes, setPendingSizes]   = useState([]);
  const [pendingStyle, setPendingStyle]   = useState("");

  // ── Applied filters ────────────────────────────────────
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes]   = useState([]);
  const [selectedStyle, setSelectedStyle]   = useState("");

  const toggleColor = (color) =>
    setPendingColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );

  const toggleSize = (size) =>
    setPendingSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );

  const applyFilters = () => {
    setSelectedColors(pendingColors);
    setSelectedSizes(pendingSizes);
    setSelectedStyle(pendingStyle);
  };

  const clearFilters = () => {
    setPendingColors([]);
    setPendingSizes([]);
    setPendingStyle("");
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedStyle("");
  };

  // ── Filter + sort ──────────────────────────────────────
  const filtered = products
    .filter((p) => {
      const matchGender   = p.gender === genderKey;
      const matchCategory = p.category?.toLowerCase() === selectedCategory.toLowerCase();
      const matchColor    = selectedColors.length > 0
        ? p.colors?.some((c) => selectedColors.includes(c)) : true;
      const matchSize     = selectedSizes.length > 0
        ? p.sizes?.some((s) => selectedSizes.includes(s)) : true;
      const matchStyle    = selectedStyle
        ? p.style?.toLowerCase() === selectedStyle.toLowerCase() : true;
      return matchGender && matchCategory && matchColor && matchSize && matchStyle;
    })
    .sort((a, b) => {
      const pa = parseFloat(String(a.price).replace(/[^0-9.]/g, ""));
      const pb = parseFloat(String(b.price).replace(/[^0-9.]/g, ""));
      if (sortBy === "Price: Low to High") return pa - pb;
      if (sortBy === "Price: High to Low") return pb - pa;
      return 0;
    });

  const genderLabel = genderKey.charAt(0).toUpperCase() + genderKey.slice(1);

  return (
    <div className="flex gap-6 mx-auto max-w-7xl px-4 my-8 items-start">

      {/* ── Sidebar ────────────────────────────────────── */}
      <aside className="border shadow-md p-6 flex flex-col gap-4 rounded-xl w-[280px] flex-shrink-0 h-fit sticky top-24">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg">Filters</h2>
          <div className="flex items-center gap-2">
            <button onClick={clearFilters} className="text-xs text-gray-400 hover:text-black transition">
              Clear all
            </button>
            <TbListDetails />
          </div>
        </div>

        <hr />

        {/* Categories */}
        <ul className="flex flex-col gap-3 text-gray-600">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center justify-between w-full hover:text-black transition ${
                  selectedCategory === cat ? "font-semibold text-black" : ""
                }`}
              >
                {cat} <IoIosArrowForward />
              </button>
            </li>
          ))}
        </ul>

        <hr />
        {/* Price */}
        <PriceFilter />
<hr />
        {/* Colors */}
        <div>
          <button
            onClick={() => setShowColors((v) => !v)}
            className="flex justify-between items-center w-full mb-3"
          >
            <h2 className="font-bold text-lg">Colors</h2>
            {showColors ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </button>
          {showColors && (
            <div className="grid grid-cols-5 gap-2">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  onClick={() => toggleColor(c.value)}
                  aria-label={`Select ${c.label}`}
                  className="relative w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center transition hover:scale-110"
                  style={{ backgroundColor: c.value }}
                >
                  {pendingColors.includes(c.value) && (
                    <IoMdCheckmark
                      className="text-sm z-10"
                      style={{ color: c.value === "#FFFFFF" ? "#000" : "#fff" }}
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <hr />

        {/* Sizes */}
        <div>
          <button
            onClick={() => setShowSizes((v) => !v)}
            className="flex justify-between items-center w-full mb-3"
          >
            <h2 className="font-bold text-lg">Size</h2>
            {showSizes ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </button>
          {showSizes && (
            <div className="grid grid-cols-2 gap-2">
              {SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`text-sm rounded-full py-2 px-3 border transition ${
                    pendingSizes.includes(size)
                      ? "bg-black text-white border-black"
                      : "bg-gray-100 text-black hover:bg-gray-200"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>

        <hr />

        {/* Dress Style */}
        <div>
          <button
            onClick={() => setShowStyles((v) => !v)}
            className="flex justify-between items-center w-full mb-3"
          >
            <h2 className="font-bold text-lg">Dress Style</h2>
            {showStyles ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </button>
          {showStyles && (
            <ul className="flex flex-col gap-3 text-gray-600">
              {DRESS_STYLES.map((style) => (
                <li key={style}>
                  <button
                    onClick={() => setPendingStyle(style === pendingStyle ? "" : style)}
                    className={`flex items-center justify-between w-full hover:text-black transition ${
                      pendingStyle === style ? "font-semibold text-black" : ""
                    }`}
                  >
                    {style} <IoIosArrowForward />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          onClick={applyFilters}
          className="bg-black text-white py-3 rounded-full text-sm hover:bg-gray-800 transition mt-2"
        >
          Apply Filter
        </button>
      </aside>

      {/* ── Product Grid ───────────────────────────────── */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-bold text-2xl">{genderLabel}'s — {selectedCategory}</h1>
            <p className="text-sm text-gray-500 mt-1">
              Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => setShowSortMenu((v) => !v)}
              className="flex items-center gap-2 text-sm border px-4 py-2 rounded-full hover:shadow transition"
            >
              {sortBy}
              <IoIosArrowDown className={`transition-transform ${showSortMenu ? "rotate-180" : ""}`} />
            </button>
            {showSortMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-10">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { setSortBy(opt); setShowSortMenu(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition ${
                      sortBy === opt ? "font-semibold" : ""
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-lg font-medium">No products found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
            <button
              onClick={clearFilters}
              className="mt-4 px-6 py-2 rounded-full border text-sm hover:bg-gray-100 transition"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <Link
                key={product.id}
                to={`/productdetail/${product.id}`}
                className="group text-center"
              >
                <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-square">
                  <img
                    src={product.images?.[0] || product.image}
                    alt={product.text}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-semibold mt-3 text-sm">{product.text}</h3>
                <StarRating rating={product.rating} />
                <p className="font-bold mt-1">{product.price}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;