import React, { useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { IoIosArrowDown } from "react-icons/io";
import { IoMdCheckmark } from "react-icons/io";
import { RiFilter3Line } from "react-icons/ri";

const StarRating = ({ rating, size = "text-sm" }) => (
  <div className={`flex items-center gap-0.5 ${size} text-yellow-400`} aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((star) => (
      <span key={star}>{star <= rating ? "★" : "☆"}</span>
    ))}
  </div>
);

// ── Interactive star picker for the write-review form ──
const StarPicker = ({ value, onChange }) => (
  <div className="flex gap-1 text-2xl">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        onClick={() => onChange(star)}
        aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
        className={star <= value ? "text-yellow-400" : "text-gray-300"}
      >
        ★
      </button>
    ))}
  </div>
);

const SORT_OPTIONS = ["Latest", "Oldest", "Highest Rated", "Lowest Rated"];

const initialReviews = [
  {
    id: 1,
    stars: 4,
    name: "Samantha D.",
    comment: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable.",
    date: "August 14, 2023",
    timestamp: new Date("2023-08-14").getTime(),
  },
  {
    id: 2,
    stars: 5,
    name: "Alex M.",
    comment: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch.",
    date: "August 15, 2023",
    timestamp: new Date("2023-08-15").getTime(),
  },
  {
    id: 3,
    stars: 4,
    name: "Ethan R.",
    comment: "Minimalistic yet stylish pattern. The fit is perfect and feels premium.",
    date: "August 16, 2023",
    timestamp: new Date("2023-08-16").getTime(),
  },
];

const REVIEWS_PER_PAGE = 6;

const RateReview = ({ productId }) => {
  const [reviews, setReviews]         = useState(initialReviews);
  const [sortBy, setSortBy]           = useState("Latest");
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showModal, setShowModal]     = useState(false);
  const [visibleCount, setVisibleCount] = useState(REVIEWS_PER_PAGE);

  // ── Write review form state ────────────────────────────
  const [form, setForm] = useState({ name: "", comment: "", stars: 0 });
  const [formError, setFormError] = useState("");

  // ── Sort logic ─────────────────────────────────────────
  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "Latest")        return b.timestamp - a.timestamp;
    if (sortBy === "Oldest")        return a.timestamp - b.timestamp;
    if (sortBy === "Highest Rated") return b.stars - a.stars;
    if (sortBy === "Lowest Rated")  return a.stars - b.stars;
    return 0;
  });

  const visibleReviews = sortedReviews.slice(0, visibleCount);
  const hasMore = visibleCount < sortedReviews.length;

  // ── Average rating ─────────────────────────────────────
  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length).toFixed(1)
    : 0;

  // ── Submit review ──────────────────────────────────────
  const handleSubmit = () => {
    if (!form.name.trim()) {
      setFormError("Please enter your name.");
      return;
    }
    if (form.stars === 0) {
      setFormError("Please select a star rating.");
      return;
    }
    if (!form.comment.trim()) {
      setFormError("Please write a comment.");
      return;
    }

    const newReview = {
      id: Date.now(),
      stars: form.stars,
      name: form.name.trim(),
      comment: form.comment.trim(),
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      timestamp: Date.now(),
    };

    setReviews((prev) => [newReview, ...prev]);
    setForm({ name: "", comment: "", stars: 0 });
    setFormError("");
    setShowModal(false);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              All Reviews
            </h2>
            {reviews.length > 0 && (
              <div className="flex items-center gap-2 mt-1">
                <StarRating rating={Math.round(avgRating)} />
                <span className="text-sm text-gray-500">
                  {avgRating} · {reviews.length} review{reviews.length !== 1 ? "s" : ""}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Sort dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowSortMenu((v) => !v)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border text-sm hover:shadow transition"
              >
                {sortBy}
                <IoIosArrowDown className={`transition-transform ${showSortMenu ? "rotate-180" : ""}`} />
              </button>

              {showSortMenu && (
                <div className="absolute top-full left-0 mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-10">
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={option}
                      onClick={() => { setSortBy(option); setShowSortMenu(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition ${
                        sortBy === option ? "font-semibold" : ""
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Filter icon */}
            <button
              className="p-3 rounded-full bg-white border hover:shadow transition"
              aria-label="Filter reviews"
            >
              <RiFilter3Line className="text-xl text-gray-700" />
            </button>

            {/* Write review */}
            <button
              onClick={() => setShowModal(true)}
              className="px-5 py-2 rounded-full bg-black text-white text-sm hover:opacity-90 transition"
            >
              Write a Review
            </button>
          </div>
        </div>

        {/* Empty state */}
        {reviews.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-medium">No reviews yet</p>
            <p className="text-sm mt-1">Be the first to review this product</p>
          </div>
        ) : (
          <>
            {/* Reviews Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
              {visibleReviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white border border-gray-200 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex justify-between items-center mb-4">
                    <StarRating rating={review.stars} />
                    <BsThreeDots className="text-gray-400 cursor-pointer" />
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-gray-900">{review.name}</h3>
                    <IoMdCheckmark className="text-white bg-green-500 rounded-full text-sm p-0.5" />
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {review.comment}
                  </p>

                  <p className="text-xs text-gray-400">Posted on {review.date}</p>
                </div>
              ))}
            </div>

            {/* Load more */}
            {hasMore && (
              <div className="text-center mt-10">
                <button
                  onClick={() => setVisibleCount((v) => v + REVIEWS_PER_PAGE)}
                  className="px-6 py-3 rounded-full border bg-white hover:bg-gray-100 transition text-sm"
                >
                  Load More Reviews
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Write Review Modal ─────────────────────────── */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4"
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
            <h3 className="text-xl font-bold mb-6">Write a Review</h3>

            <div className="flex flex-col gap-4">
              {/* Star picker */}
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Your Rating</label>
                <StarPicker
                  value={form.stars}
                  onChange={(stars) => setForm((f) => ({ ...f, stars }))}
                />
              </div>

              {/* Name */}
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Your Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Samantha D."
                  className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>

              {/* Comment */}
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Your Review</label>
                <textarea
                  value={form.comment}
                  onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))}
                  placeholder="Share your experience..."
                  rows={4}
                  className="w-full border rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10 resize-none"
                />
              </div>

              {/* Error */}
              {formError && (
                <p className="text-red-500 text-xs">{formError}</p>
              )}

              {/* Actions */}
              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => { setShowModal(false); setFormError(""); }}
                  className="flex-1 py-3 rounded-full border text-sm hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 py-3 rounded-full bg-black text-white text-sm hover:bg-gray-800 transition"
                >
                  Submit Review
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default RateReview;