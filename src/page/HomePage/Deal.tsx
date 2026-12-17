
import { CgArrowRight } from "react-icons/cg";
import big from "../../assets/IMG/allbig.png";
import { NavLink } from "react-router-dom";

const Deal = () => {
  return (
    <section className="w-full min-h-[50vh] py-12 bg-[#E9F4FD] flex justify-center items-center">
      <div className="w-[90%] max-w-7xl flex flex-col-reverse md:flex-row justify-between items-center gap-8">

        {/* Text */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start gap-4">

          <p className="text-xl lg:text-2xl font-medium text-blue-500">
            Upgrade Your Tech
          </p>

          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-center md:text-left">
            Big Deals. Bigger Savings.
          </h1>

          <p className="text-blue-500 text-sm sm:text-base text-center md:text-left">
            Prices on phones, laptops and accessories.
          </p>

          <NavLink to="/shop">
            <button className="h-12 lg:h-14 flex items-center px-8 justify-center gap-4 bg-black rounded-full cursor-pointer text-white font-medium transition-all duration-300 hover:bg-blue-800 hover:scale-105">
              <span>Shop Deals</span>
              <CgArrowRight className="text-white text-2xl" />
            </button>
          </NavLink>

        </div>

        {/* Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={big}
            className="w-full max-w-[450px] lg:max-w-full object-contain"
            alt="Big deals on gadgets"
          />
        </div>

      </div>
    </section>
  );
};

export default Deal;
