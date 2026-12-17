
import { GoStarFill } from "react-icons/go";
import iphone from "../../assets/IMG/iphone.png";
import samsung from "../../assets/IMG/samsung.png";
import mark from "../../assets/IMG/macBook.png";
import lev from "../../assets/IMG/lenovo.png";
import { NavLink } from "react-router-dom";

const products = [
  {
    name: "Iphone 15 Pro",
    image: iphone,
    rating: 134,
    price: "$999",
    oldPrice: "$1,199",
  },
  {
    name: "Samsung Galaxy S24",
    image: samsung,
    rating: 58,
    price: "$849",
    oldPrice: "$1,099",
  },
  {
    name: "MacBook Air M2",
    image: mark,
    rating: 78,
    price: "$1,099",
    oldPrice: "$1,399",
  },
  {
    name: "Lenovo Legion 5",
    image: lev,
    rating: 78,
    price: "$899",
    oldPrice: "$1,199",
  },
];

const Product = () => {
  return (
    <section className="w-full py-12 lg:py-16 flex justify-center items-center">
      <div className="w-[90%] max-w-7xl flex flex-col items-center gap-8">

        {/* Heading */}
        <div className="w-full flex flex-col md:flex-row md:justify-between items-center gap-5">

          <div className="flex flex-col gap-3 text-center md:text-left">
            <h1 className="text-[#000014] text-3xl sm:text-4xl lg:text-5xl font-bold">
              Featured Products
            </h1>

            <p className="text-blue-500 text-lg sm:text-xl lg:text-2xl">
              Top Picks, handpicked for you
            </p>
          </div>

          <NavLink
            to="/shop"
            className="text-blue-600 text-base font-medium hover:text-blue-800 transition-colors"
          >
            View All →
          </NavLink>

        </div>

        {/* Product Cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((item) => (
            <div
              key={item.name}
              className="w-full min-w-0 bg-[#F4F5F7] rounded-2xl flex flex-col justify-between items-center p-5 gap-3 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-full h-48 flex justify-center items-center">
                <img
                  src={item.image}
                  className="max-w-full max-h-full object-contain"
                  alt={item.name}
                />
              </div>

              <div className="w-full">
                <p className="text-black font-medium text-lg sm:text-xl">
                  {item.name}
                </p>

                <div className="flex items-center gap-1 text-yellow-500 mt-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <GoStarFill key={index} />
                  ))}

                  <p className="text-[#9EA1AA] text-sm ml-1">
                    ({item.rating})
                  </p>
                </div>

                <p className="text-black font-medium mt-2">
                  {item.price}{" "}
                  <span className="text-[#9EA1AA] line-through">
                    {item.oldPrice}
                  </span>
                </p>
              </div>

              <button className="w-full h-11 lg:h-12 rounded-full font-medium text-white bg-blue-800 hover:bg-blue-600 transition-all duration-300">
                Add to Cart
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Product;
