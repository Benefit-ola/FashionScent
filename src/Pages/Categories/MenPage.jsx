import React from "react";
import CategoryPage from "./CategoryPage";
import menBenner from "../../assets/menBenner.jpg"

const MenPage = () => {
  return (
    <div>
      {/* Hero banner unique to Men */}
      <div className="relative h-64 bg-gray-900 flex items-center justify-center mb-8 overflow-hidden">
        <img
          src={menBenner}
          alt="Men's Collection"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative text-center text-white z-10">
          <p className="text-sm uppercase tracking-widest mb-2">New Season</p>
          <h1 className="text-4xl font-extrabold">Men's Collection</h1>
          <p className="text-sm mt-2 text-gray-300">
            Discover the latest in men's fashion
          </p>
        </div>
      </div>

      {/* Shared category grid */}
      <CategoryPage gender="men" />
    </div>
  );
};

export default MenPage;