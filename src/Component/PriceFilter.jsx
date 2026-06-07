import { useState } from "react";

export default function PriceFilter() {
  const [minPrice, setMinPrice] = useState(50);
  const [maxPrice, setMaxPrice] = useState(200);

  return (
    <div className="p-4">
      <h3 className="text-xl font-bold mb-6">Price</h3>

      <div className="relative h-8">
        <input
          type="range"
          min="0"
          max="500"
          value={minPrice}
          onChange={(e) =>
            setMinPrice(Math.min(Number(e.target.value), maxPrice - 10))
          }
          className="absolute w-full accent-black"
        />

        <input
          type="range"
          min="0"
          max="500"
          value={maxPrice}
          onChange={(e) =>
            setMaxPrice(Math.max(Number(e.target.value), minPrice + 10))
          }
          className="absolute w-full accent-black"
        />
      </div>

      <div className="flex justify-between mt-4 font-semibold">
        <span>#{minPrice}</span>
        <span>#{maxPrice}</span>
      </div>
    </div>
  );
}