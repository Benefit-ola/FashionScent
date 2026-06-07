import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiSearch, FiMenu, FiX } from "react-icons/fi";
import { FaRegCircleUser } from "react-icons/fa6";
import { RiArrowDropDownLine } from "react-icons/ri";
import logo from "../../../../assets/logo.png";
import { useCart } from "../../../../Context/CartContext";
import { useProducts } from "../../../../Context/ProductContext";

const Navbar = () => {
  const { totalItems } = useCart();
  const { products } = useProducts();
  const navigate = useNavigate();

  const [openMenu, setOpenMenu]           = useState(false);
  const [desktopShopOpen, setDesktopShopOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen]   = useState(false);
  const [searchQuery, setSearchQuery]     = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults]     = useState(false);

  // ── Live search ────────────────────────────────────────
  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length < 2) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    const results = products.filter((p) =>
      p.text?.toLowerCase().includes(query.toLowerCase()) ||
      p.category?.toLowerCase().includes(query.toLowerCase())
    );

    setSearchResults(results.slice(0, 6));
    setShowResults(true);
  };

  // ── Submit — navigate to product or search page ────────
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setShowResults(false);
    setSearchQuery("");
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleResultClick = (id) => {
    setShowResults(false);
    setSearchQuery("");
    navigate(`/productdetail/${id}`);
  };

  const closeSearch = () => {
    setShowResults(false);
    setSearchQuery("");
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-black text-white text-center text-sm py-2">
        Sign up and get <span className="font-semibold">20% off</span> your
        first order.{" "}
        <Link to="/signup" className="underline cursor-pointer ml-1">
          Sign Up Now
        </Link>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link to="/">
              <img src={logo} alt="Logo" className="w-[130px]" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <div
                className="relative"
                onMouseEnter={() => setDesktopShopOpen(true)}
                onMouseLeave={() => setDesktopShopOpen(false)}
              >
                <button className="flex items-center text-gray-700 hover:text-black">
                  Shop
                  <RiArrowDropDownLine
                    className={`text-2xl transition-transform ${
                      desktopShopOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {desktopShopOpen && (
                  <div className="absolute top-full left-0 mt-2 w-60 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50">
                    <Link to="/men"         className="block px-4 py-2 hover:bg-gray-100">Men's Fashion</Link>
                    <Link to="/women"       className="block px-4 py-2 hover:bg-gray-100">Women's Fashion</Link>
                    <Link to="/kids"        className="block px-4 py-2 hover:bg-gray-100">Kids</Link>
                    <Link to="/accessories" className="block px-4 py-2 hover:bg-gray-100">Accessories</Link>
                  </div>
                )}
              </div>

              <Link to="/sale"         className="text-gray-700 hover:text-black transition">On Sale</Link>
              <Link to="/new-arrivals" className="text-gray-700 hover:text-black transition">New Arrivals</Link>
              <Link to="/brands"       className="text-gray-700 hover:text-black transition">Brands</Link>
            </nav>

            {/* Desktop Search */}
            <div className="hidden md:flex relative flex-1 max-w-md mx-8">
              <form onSubmit={handleSearchSubmit} className="w-full">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={handleSearch}
                  onBlur={() => setTimeout(closeSearch, 150)}
                  onFocus={() => searchResults.length > 0 && setShowResults(true)}
                  placeholder="Search products..."
                  className="w-full bg-gray-100 rounded-full pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-black/10"
                />
              </form>

              {/* Dropdown results */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50 max-h-72 overflow-y-auto">
                  {searchResults.map((product) => (
                    <button
                      key={product.id}
                      onMouseDown={() => handleResultClick(product.id)}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-left"
                    >
                      <img
                        src={product.images?.[0] || product.image}
                        alt={product.text}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      />
                      <div>
                        <p className="text-sm font-medium">{product.text}</p>
                        <p className="text-xs text-gray-400">{product.price}</p>
                      </div>
                    </button>
                  ))}

                  {/* View all results */}
                  <button
                    onMouseDown={handleSearchSubmit}
                    className="w-full text-center text-xs text-gray-500 hover:text-black py-2 border-t mt-1"
                  >
                    View all results for "{searchQuery}"
                  </button>
                </div>
              )}

              {/* No results */}
              {showResults && searchResults.length === 0 && searchQuery.length >= 2 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg py-4 z-50 text-center text-sm text-gray-400">
                  No products found for "{searchQuery}"
                </div>
              )}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-5">
              <Link to="/cart" className="relative text-2xl hover:text-black">
                <FiShoppingCart />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 text-[11px] rounded-full bg-black text-white flex items-center justify-center">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </Link>

              <Link to="/profile" className="text-2xl hover:text-black hidden md:block">
                <FaRegCircleUser />
              </Link>

              <button
                onClick={() => setOpenMenu(!openMenu)}
                className="lg:hidden text-2xl"
              >
                {openMenu ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      {openMenu && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpenMenu(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 lg:hidden ${
          openMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b">
          <img src={logo} alt="Logo" className="w-[120px]" />
          <button onClick={() => setOpenMenu(false)} aria-label="Close menu">
            <FiX size={24} />
          </button>
        </div>

        <nav className="p-6 overflow-y-auto h-[calc(100%-80px)]">
          <ul className="space-y-5">
            {/* Mobile Shop Dropdown */}
            <li>
              <button
                onClick={() => setMobileShopOpen(!mobileShopOpen)}
                className="flex items-center justify-between w-full"
              >
                Shop
                <RiArrowDropDownLine
                  className={`text-2xl transition-transform ${
                    mobileShopOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileShopOpen && (
                <div className="mt-3 ml-4 space-y-3 text-sm">
                  <Link to="/men"         onClick={() => setOpenMenu(false)} className="block">Men's Fashion</Link>
                  <Link to="/women"       onClick={() => setOpenMenu(false)} className="block">Women's Fashion</Link>
                  <Link to="/kids"        onClick={() => setOpenMenu(false)} className="block">Kids</Link>
                  <Link to="/accessories" onClick={() => setOpenMenu(false)} className="block">Accessories</Link>
                </div>
              )}
            </li>

            <li><Link to="/sale"         onClick={() => setOpenMenu(false)}>On Sale</Link></li>
            <li><Link to="/new-arrivals" onClick={() => setOpenMenu(false)}>New Arrivals</Link></li>
            <li><Link to="/brands"       onClick={() => setOpenMenu(false)}>Brands</Link></li>

            {/* Mobile Cart */}
            <li>
              <Link
                to="/cart"
                onClick={() => setOpenMenu(false)}
                className="flex items-center justify-between"
              >
                Cart
                {totalItems > 0 && (
                  <span className="w-5 h-5 text-[11px] rounded-full bg-black text-white flex items-center justify-center">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </Link>
            </li>
          </ul>

          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative mt-8">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Search..."
              className="w-full bg-gray-100 rounded-full pl-10 py-3 pr-4 outline-none"
            />
          </form>

          {/* Mobile search results */}
          {showResults && searchResults.length > 0 && (
            <div className="mt-2 border border-gray-200 rounded-xl overflow-hidden">
              {searchResults.map((product) => (
                <button
                  key={product.id}
                  onClick={() => { handleResultClick(product.id); setOpenMenu(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-left border-b last:border-0"
                >
                  <img
                    src={product.images?.[0] || product.image}
                    alt={product.text}
                    className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                  />
                  <div>
                    <p className="text-sm font-medium">{product.text}</p>
                    <p className="text-xs text-gray-400">{product.price}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </nav>
      </div>
    </>
  );
};

export default Navbar;