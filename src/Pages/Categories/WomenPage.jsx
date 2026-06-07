import React from "react";
import CategoryPage from "./CategoryPage";
import womenBanner from "../../assets/womenDress1.jpg"
const WomenPage = () => {
  return (
    <div>
      <div className="relative h-64 bg-pink-100 flex items-center justify-center mb-8 overflow-hidden">
        <img
          src={womenBanner}
          alt="Women's Collection"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative text-center text-white z-10">
          <p className="text-sm uppercase tracking-widest mb-2">New Arrivals</p>
          <h1 className="text-4xl font-extrabold">Women's Collection</h1>
          <p className="text-sm mt-2 text-gray-300">
            Style that speaks for itself
          </p>
        </div>
      </div>

      <CategoryPage gender="women" />
    </div>
  );
};

export default WomenPage;