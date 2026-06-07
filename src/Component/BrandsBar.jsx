import "./HeroSection/Hero.css"

import versace from "../assets/versace.svg";
import zara from "../assets/zara.svg";
import gucci from "../assets/gucci.svg";
import prada from "../assets/prada.svg";
import ck from "../assets/ck.svg";

const brands = [versace, zara, gucci, prada, ck];

export default function BrandsBar() {
  return (
    <section className="bg-black py-8 overflow-hidden">
      <div className="flex animate-marquee w-max">
        {[...brands, ...brands].map((logo, index) => (
          <div
            key={index}
            className="flex-shrink-0 px-10 md:px-16"
          >
            <img
              src={logo}
              alt="brand logo"
              className="h-8 md:h-10 object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}