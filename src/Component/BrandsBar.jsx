import versace from "../assets/versace.svg";
import zara from "../assets/zara.svg";
import gucci from "../assets/gucci.svg";
import prada from "../assets/prada.svg";
import ck from "../assets/ck.svg"

const brands = [versace, zara, gucci, prada, ck];

export default function BrandsBar() {
  return (
    <section className="bg-black py-8">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between flex-wrap gap-8">
        {brands.map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt="brand logo"
            className="h-8 md:h-10 object-contain"
          />
        ))}
      </div>
    </section>
  );
}