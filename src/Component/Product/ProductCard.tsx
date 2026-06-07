const ProductCard = ({ id, image, text, stars, price, rating }) => {
  return (
    <div className="space-y-3 cursor-pointer">
      {/* Fixed aspect ratio — all cards same height */}
      <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-square">
        <img
          src={image}
          alt={text}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      <h3 className="font-semibold text-sm">{text}</h3>

      <div className="flex items-center gap-1 text-yellow-400 text-sm">
        {[1, 2, 3, 4, 5].map((s) => (
          <span key={s}>{s <= Math.round(rating || 0) ? "★" : "☆"}</span>
        ))}
      </div>

      <h4 className="font-bold text-lg">{price}</h4>
    </div>
  );
};

export default ProductCard;