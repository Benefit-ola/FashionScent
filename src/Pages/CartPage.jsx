import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaArrowRight, FaMinus, FaPlus, FaTag } from "react-icons/fa6";
import { useCart } from "../Context/CartContext";



const DELIVERY_FEE = 15;
const DISCOUNT_RATE = 0.2;
const VALID_PROMOS = { SAVE10: 10, FAIDAT20: 20 };

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const [promoCode, setPromoCode]         = useState("");
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoMsg, setPromoMsg]           = useState({ text: "", type: "" });

  // ── Promo ──────────────────────────────────────────────
  const applyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (VALID_PROMOS[code]) {
      setPromoDiscount(VALID_PROMOS[code]);
      setPromoMsg({ text: `Promo applied! Extra $${VALID_PROMOS[code]} off.`, type: "success" });
    } else {
      setPromoDiscount(0);
      setPromoMsg({ text: "Invalid promo code.", type: "error" });
    }
  };

  // ── Computed totals from context ───────────────────────
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = subtotal * DISCOUNT_RATE + promoDiscount;
  const total    = Math.max(0, subtotal - discount + (cartItems.length > 0 ? DELIVERY_FEE : 0));

  // ── Empty state ────────────────────────────────────────
  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-gray-500">
        <p className="text-xl font-semibold">Your cart is empty</p>
        <p className="text-sm mt-2">Go add some items!</p>
        <button
          onClick={() => navigate("/")}
          className="mt-6 px-6 py-3 bg-black text-white rounded-full text-sm hover:bg-gray-800 transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="font-extrabold text-2xl mb-6">
        YOUR CART{" "}
        <span className="text-gray-400 font-normal text-base">
          ({cartItems.length})
        </span>
      </h2>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* ── Cart Items ───────────────────────────────── */}
        <div className="flex-1 border rounded-2xl divide-y">
          {cartItems.map((item) => (
            <div
              key={`${item.id}-${item.size}-${item.color}`}
              className="flex gap-4 p-4 items-start"
            >
              {/* Image */}
              <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-bold text-sm md:text-base leading-tight">
                    {item.name}
                  </h3>
                  <button
                    onClick={() => removeFromCart(item.id, item.size, item.color)}
                    aria-label={`Remove ${item.name}`}
                    className="text-red-500 hover:text-red-700 flex-shrink-0"
                  >
                    <RiDeleteBin6Line className="text-xl" />
                  </button>
                </div>

                <p className="text-gray-400 text-sm mt-1">Size: {item.size}</p>
                <p className="text-gray-400 text-sm">Color: {item.color}</p>

                <div className="flex justify-between items-center mt-3">
                  <span className="font-bold text-lg">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>

                  {/* Quantity */}
                  <div
                    className="flex items-center gap-4 border rounded-full px-4 py-2 bg-gray-100"
                    role="group"
                    aria-label={`Quantity for ${item.name}`}
                  >
                    <FaMinus
                      className="cursor-pointer text-sm"
                      onClick={() => updateQuantity(item.id, item.size, item.color, -1)}
                      aria-label="Decrease"
                    />
                    <span className="text-sm font-medium w-4 text-center">
                      {item.qty}
                    </span>
                    <FaPlus
                      className="cursor-pointer text-sm"
                      onClick={() => updateQuantity(item.id, item.size, item.color, 1)}
                      aria-label="Increase"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Order Summary ─────────────────────────────── */}
        <div className="border rounded-2xl p-5 h-fit lg:w-80 flex-shrink-0">
          <h2 className="font-bold text-lg mb-4">Order Summary</h2>

          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-500">
                Discount (20%{promoDiscount > 0 ? " + promo" : ""})
              </span>
              <span className="text-red-500 font-semibold">-${discount.toFixed(2)}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-500">Delivery Fee</span>
              <span className="font-semibold">${DELIVERY_FEE.toFixed(2)}</span>
            </li>
            <li><hr /></li>
            <li className="flex justify-between font-bold text-base">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </li>
          </ul>

          {/* Promo */}
          <div className="flex gap-2 items-center mt-4">
            <div className="relative flex-1">
              <FaTag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code"
                className="w-full pl-9 pr-3 py-2 rounded-full bg-gray-100 outline-none text-sm"
              />
            </div>
           <button
  onClick={applyPromo}
  className="py-2 px-4 rounded-full bg-black text-white text-sm hover:bg-gray-800 transition"
>
  Apply
</button>
          </div>

          {promoMsg.text && (
            <p className={`text-xs mt-2 ${promoMsg.type === "success" ? "text-green-600" : "text-red-500"}`}>
              {promoMsg.text}
            </p>
          )}

       <button
  onClick={() => navigate("/checkout")}
  className="mt-5 py-4 w-full flex items-center gap-2 justify-center rounded-full bg-black text-white text-sm hover:bg-gray-800 transition"
>
  Go to Checkout <FaArrowRight />
</button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;