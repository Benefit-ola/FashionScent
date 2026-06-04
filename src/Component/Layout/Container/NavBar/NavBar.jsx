import { useState } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiSearch, FiMenu, FiX } from "react-icons/fi";
import { FaRegCircleUser } from "react-icons/fa6";
import { RiArrowDropDownLine } from "react-icons/ri";
import logo from "../../../../assets/logo.png";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [desktopShopOpen, setDesktopShopOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-black text-white text-center text-sm py-2">
        Sign up and get <span className="font-semibold">20% off</span> your
        first order.
        <span className="underline cursor-pointer ml-1">Sign Up Now</span>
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
              {/* Shop Dropdown */}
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
                    <Link
                      to="/men"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Men's Fashion
                    </Link>

                    <Link
                      to="/women"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Women's Fashion
                    </Link>

                    <Link
                      to="/shoes"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Shoes
                    </Link>

                    <Link
                      to="/accessories"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Accessories
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/sale"
                className="text-gray-700 hover:text-black transition"
              >
                On Sale
              </Link>

              <Link
                to="/new-arrivals"
                className="text-gray-700 hover:text-black transition"
              >
                New Arrivals
              </Link>

              <Link
                to="/brands"
                className="text-gray-700 hover:text-black transition"
              >
                Brands
              </Link>
            </nav>

            {/* Search */}
            <div className="hidden md:flex relative flex-1 max-w-md mx-8">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

              <input
                type="search"
                placeholder="Search products..."
                className="w-full bg-gray-100 rounded-full pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-5">
              <Link
                to="/cart-page"
                className="relative text-2xl hover:text-black"
              >
                <FiShoppingCart />

                <span className="absolute -top-2 -right-2 w-5 h-5 text-[11px] rounded-full bg-black text-white flex items-center justify-center">
                  0
                </span>
              </Link>

              <Link
                to="/profile"
                className="text-2xl hover:text-black hidden md:block"
              >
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

          <button onClick={() => setOpenMenu(false)}>
            <FiX size={24} />
          </button>
        </div>

        <nav className="p-6">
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
                  <Link
                    to="/men"
                    onClick={() => setOpenMenu(false)}
                    className="block"
                  >
                    Men's Fashion
                  </Link>

                  <Link
                    to="/women"
                    onClick={() => setOpenMenu(false)}
                    className="block"
                  >
                    Women's Fashion
                  </Link>

                  <Link
                    to="/shoes"
                    onClick={() => setOpenMenu(false)}
                    className="block"
                  >
                    Shoes
                  </Link>

                  <Link
                    to="/accessories"
                    onClick={() => setOpenMenu(false)}
                    className="block"
                  >
                    Accessories
                  </Link>
                </div>
              )}
            </li>

            <li>
              <Link to="/sale" onClick={() => setOpenMenu(false)}>
                On Sale
              </Link>
            </li>

            <li>
              <Link to="/new-arrivals" onClick={() => setOpenMenu(false)}>
                New Arrivals
              </Link>
            </li>

            <li>
              <Link to="/brands" onClick={() => setOpenMenu(false)}>
                Brands
              </Link>
            </li>
          </ul>

          {/* Mobile Search */}
          <div className="relative mt-8">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

            <input
              type="search"
              placeholder="Search..."
              className="w-full bg-gray-100 rounded-full pl-10 py-3 pr-4 outline-none"
            />
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;