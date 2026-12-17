
import { BsArrowRight } from "react-icons/bs";
import phone from "../../assets/IMG/phones.png";
import laptop from "../../assets/IMG/laptops.png";
import access from "../../assets/IMG/accessories.png";
import deal from "../../assets/IMG/specila.png";
import { NavLink } from "react-router-dom";

const Services = () => {
  const categories = [
    {
      title: "Phones",
      description: "Latest smartphones from top brands",
      image: phone,
      imageStyle: "w-40 md:w-48 lg:w-40",
    },
    {
      title: "Laptops",
      description: "PowerFul laptops for work, study and play",
      image: laptop,
      imageStyle: "w-40 md:w-48 lg:w-52",
    },
    {
      title: "Accessories",
      description: "Everything you need for your devices",
      image: access,
      imageStyle: "w-48 md:w-52 lg:w-52",
    },
    {
      title: "Deals",
      description: "Great offers on your favorites products.",
      image: deal,
      imageStyle: "w-48 md:w-52 lg:w-52",
    },
  ];

  return (
    <section className="w-full min-h-screen bg-white flex justify-center items-center py-12">
      <div className="w-[90%] max-w-7xl flex flex-col items-center gap-8">

        {/* Heading */}
        <div className="w-full flex flex-col lg:flex-row lg:justify-between lg:items-end gap-5">
          <div className="flex flex-col gap-3 text-center lg:text-left">
            <h1 className="text-[#000014] text-3xl sm:text-4xl lg:text-5xl font-bold">
              Shop by Category
            </h1>

            <p className="text-blue-500 text-base sm:text-xl lg:text-2xl">
              Find the perfect device for your needs
            </p>
          </div>

          <NavLink
            to="/shop"
            className="text-blue-600 text-base font-medium flex items-center justify-center lg:justify-end gap-2 hover:gap-3 transition-all"
          >
            View All <BsArrowRight />
          </NavLink>
        </div>

        {/* Category Cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {categories.map((category) => (
            <div
              key={category.title}
              className="w-full min-h-[340px] lg:min-h-[380px] bg-[#F4F5F7] rounded-2xl flex flex-col justify-center items-center gap-5 py-6 px-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              {/* Image */}
              <div className="w-full h-40 flex justify-center items-center">
                <img
                  src={category.image}
                  className={`${category.imageStyle} max-h-40 object-contain`}
                  alt={category.title}
                />
              </div>

              {/* Title */}
              <p className="text-[#000014] w-[85%] font-medium text-2xl sm:text-3xl text-left">
                {category.title}
              </p>

              {/* Description and Arrow */}
              <div className="w-[85%] flex items-center justify-between gap-3">
                <p className="text-[#000014] text-sm sm:text-base flex-1">
                  {category.description}
                </p>

                <NavLink
                  to="/shop"
                  aria-label={`Shop ${category.title}`}
                  className="bg-[#000014] text-white w-11 h-11 min-w-11 rounded-full flex justify-center items-center hover:bg-blue-600 transition-colors duration-300"
                >
                  <BsArrowRight className="text-2xl" />
                </NavLink>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;
