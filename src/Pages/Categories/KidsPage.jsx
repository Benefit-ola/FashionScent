import React from "react";
import CategoryPage from "./CategoryPage";
import kidsBanner from "../../assets/kidsBanner.jpg"

const KidsPage = () => {
  return (
    <div>
      <div className="relative h-64 bg-yellow-50 flex items-center justify-center mb-8 overflow-hidden">
        <img
          src={kidsBanner}
          alt="Kids' Collection"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative text-center z-10">
          <p className="text-sm uppercase tracking-widest mb-2 text-gray-700">
            Fun & Comfortable
          </p>
          <h1 className="text-4xl font-extrabold text-gray-900">
            Kids' Collection
          </h1>
          <p className="text-sm mt-2 text-gray-600">
            Bright colours, durable fabrics, endless fun
          </p>
        </div>
      </div>

      <CategoryPage gender="kids" />
    </div>
  );
};

export default KidsPage;