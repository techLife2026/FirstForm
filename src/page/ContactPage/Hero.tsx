
import { NavLink } from "react-router-dom";

const Hero = () => {
  return (
    <section className="w-full min-h-[70vh] lg:h-[94vh] bg-[url('bac.png')] flex justify-center items-center bg-cover bg-center">
      <div className="w-[90%] max-w-7xl min-h-[60vh] flex justify-center md:justify-start items-center">
        <div className="w-full">

          <NavLink to="/contact">
            <p className="font-medium text-xl md:text-2xl text-[#ffffffc4] text-center md:text-left">
              Contact
            </p>
          </NavLink>

          <h1 className="text-white font-bold text-4xl sm:text-5xl lg:text-6xl text-center md:text-left mt-2">
            Contact Us
          </h1>

          <p className="text-white text-base sm:text-lg lg:text-3xl text-center md:text-left max-w-3xl mt-4">
            We're here to help! Get in touch with us for any questions,
            orders, or support you need.
          </p>

        </div>
      </div>
    </section>
  );
};

export default Hero;
