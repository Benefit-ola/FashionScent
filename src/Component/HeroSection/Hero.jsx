import hero from "../../assets/hero.svg";
import star from "../../assets/bstar.svg";

const Hero = () => {
  return (
    <section className="bg-[#F2F0F1] min-h-screen px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">

        {/* Left Content */}
        <div className="flex-1 py-12 lg:py-0 space-y-6 relative">
          <img
            src={star}
            alt=""
            className="hidden md:block absolute top-0 right-10 w-12"
          />

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-xl">
            FIND CLOTHES THAT MATCH YOUR STYLE
          </h1>

          <p className="text-gray-600 max-w-lg">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>

          <button className="bg-black text-white px-10 py-4 rounded-full hover:bg-gray-800 transition">
            Shop Now
          </button>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 pt-6">
            <div>
              <h2 className="font-bold text-3xl">200+</h2>
              <p className="text-gray-500 text-sm">
                International Brands
              </p>
            </div>

            <div>
              <h2 className="font-bold text-3xl">2,000+</h2>
              <p className="text-gray-500 text-sm">
                High-Quality Products
              </p>
            </div>

            <div>
              <h2 className="font-bold text-3xl">30,000+</h2>
              <p className="text-gray-500 text-sm">
                Happy Customers
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative flex justify-center">
          <img
            src={star}
            alt=""
            className="absolute top-10 right-10 w-20"
          />

          <img
            src={hero}
            alt="Fashion Models"
            className="w-full max-w-[550px] h-auto"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;