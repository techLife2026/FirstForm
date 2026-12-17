
import { CgArrowRight } from "react-icons/cg";
import { GiLifeSupport } from "react-icons/gi";
import { MdOutlineGppGood } from "react-icons/md";
import { RiSecurePaymentLine } from "react-icons/ri";
import pho from "../../assets/IMG/right-img.png";
import { NavLink } from "react-router-dom";
import CookieConsent from "../../component/static/CookieConsent";

const Hero = () => {
  return (
    <>
      <section className="min-h-screen  w-full bg-[url('hom-dam-bg.png')] bg-center bg-cover flex justify-center items-center py-20 lg:py-0">

        <div className="w-[90%] max-w-7xl flex flex-col lg:flex-row justify-center lg:justify-between items-center gap-8">

          {/* Left Content */}
          <div className="w-full lg:w-1/2 gap-5 lg:gap-6 flex flex-col justify-center items-center lg:items-start">

            <p className="text-blue-500 font-medium text-sm sm:text-base lg:text-xl">
              Latest Phones & Laptops
            </p>

            <h1 className="text-white font-bold text-4xl sm:text-5xl md:text-6xl text-center lg:text-left leading-tight">
              Power Your World
            </h1>

            <p className="text-white text-base sm:text-xl md:text-2xl lg:text-3xl w-full text-center lg:text-left">
              Top brands Best prices, fast delivery
            </p>

            <NavLink to="/shop">
              <button className="h-12 lg:h-14 flex items-center w-48 justify-center gap-2.5 bg-blue-600 rounded-full px-5 text-white transition-all duration-300 hover:bg-blue-500 hover:scale-105">
                <span>Shop Now</span>
                <CgArrowRight className="text-white text-xl" />
              </button>
            </NavLink>

            <hr className="bg-blue-500 w-full h-1 border-0 my-2" />

            {/* Store Benefits */}
            <div className="w-full flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6">

              <div className="flex items-center gap-2 text-white font-medium text-xs sm:text-sm lg:text-base">
                <MdOutlineGppGood className="text-lg shrink-0" />
                <p>Genuine Products</p>
              </div>

              <div className="flex items-center gap-2 text-white font-medium text-xs sm:text-sm lg:text-base">
                <RiSecurePaymentLine className="text-lg shrink-0" />
                <p>Secure Payment</p>
              </div>

              <div className="flex items-center gap-2 text-white font-medium text-xs sm:text-sm lg:text-base">
                <MdOutlineGppGood className="text-lg shrink-0" />
                <p>Fast Delivery</p>
              </div>

              <div className="flex items-center gap-2 text-white font-medium text-xs sm:text-sm lg:text-base">
                <GiLifeSupport className="text-lg shrink-0" />
                <p>24/7 Support</p>
              </div>

            </div>
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <img
              src={pho}
              className="w-full max-w-[320px] sm:max-w-[420px] md:max-w-[500px] lg:max-w-full object-contain"
              alt="Phones and laptops"
            />
          </div>

        </div>
      </section>

      <CookieConsent />
    </>
  );
};

export default Hero;
