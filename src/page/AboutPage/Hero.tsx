
import { CgArrowRight } from "react-icons/cg";
import sec from "../../assets/IMG/Modern Gadget Showcase.png";

const Hero = () => {
  return (
    <section className="w-full min-h-screen pt-20 bg-[url('ba.png')] bg-cover bg-center flex justify-center items-center">
      <div className="w-[90%] max-w-7xl min-h-[85vh] flex flex-col lg:flex-row justify-center lg:justify-between items-center gap-8 py-10">

        {/* Left Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start gap-4">

          <p className="font-medium text-xl md:text-2xl text-[#ffffffc4]">
            About
          </p>

          <h1 className="text-white font-bold w-full max-w-2xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight lg:leading-[1.2] text-center lg:text-left">
            Your Trusted Store for Quality Products
          </h1>

          <p className="text-white text-sm sm:text-base md:text-xl lg:text-2xl w-full text-center lg:text-left mt-2">
            Smart choices. Quality products. Shopping made easy.
          </p>

          <p className="text-white font-bold text-sm sm:text-base lg:text-lg w-full max-w-2xl text-center lg:text-left">
            Welcome to Damilola Stores, your reliable destination for quality
            phones, laptops, accessories, and other everyday products. We are
            committed to making it easier for you to find the products you need
            at competitive prices.
          </p>

          <button className="h-12 lg:h-14 flex items-center w-full max-w-60 justify-center gap-2.5 bg-blue-600 rounded-full text-white transition-all duration-300 hover:bg-blue-500 hover:scale-105 mt-3">
            <span>Explore our Store</span>
            <CgArrowRight className="text-white text-xl" />
          </button>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2 flex justify-center items-center">
          <img
            src={sec}
            className="w-full max-w-[320px] sm:max-w-100 md:max-w-125 lg:max-w-full object-contain"
            alt="Damilola Stores gadgets"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
