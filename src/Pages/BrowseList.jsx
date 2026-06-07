import { Link } from "react-router-dom";
import image1 from "../assets/casual.svg";
import image2 from "../assets/formal.svg";
import image3 from "../assets/party.svg";
import image4 from "../assets/gym.svg";

const STYLES = [
  { label: "Casual", image: image1, link: "/style/casual" },
  { label: "Formal", image: image2, link: "/style/formal" },
  { label: "Party",  image: image3, link: "/style/party"  },
  { label: "Gym",    image: image4, link: "/style/gym"    },
];

const StyleCard = ({ label, image, link }) => (
  <Link to={link} className="group relative overflow-hidden rounded-3xl cursor-pointer block">
    <img
      src={image}
      alt={label}
      className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
    <div className="absolute top-6 left-6">
      <h3 className="text-black text-2xl font-bold group-hover:underline transition">
        {label}
      </h3>
    </div>
  </Link>
);

const BrowseList = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto bg-[#F0F0F0] rounded-[40px] p-6 md:p-10 lg:p-14">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-gray-500">
            Categories
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-3 text-gray-900">
            Browse By Dress Style
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Discover outfits tailored to every occasion, mood, and lifestyle.
          </p>
        </div>

        {/* Top Row */}
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-5 mb-5">
          <StyleCard {...STYLES[0]} />
          <StyleCard {...STYLES[1]} />
        </div>

        {/* Bottom Row */}
        <div className="grid md:grid-cols-[1.5fr_1fr] gap-5">
          <StyleCard {...STYLES[2]} />
          <StyleCard {...STYLES[3]} />
        </div>

      </div>
    </section>
  );
};

export default BrowseList;