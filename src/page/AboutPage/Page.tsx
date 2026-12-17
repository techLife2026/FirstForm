
import wow from "../../assets/IMG/Screenshot 2026-10-12 123511.png";

const Page = () => {
  return (
    <section className="w-full min-h-[70vh] py-12 lg:py-16 bg-white flex items-center justify-center">
      <div className="w-[90%] max-w-7xl flex flex-col md:flex-row justify-center lg:justify-between items-center gap-8 lg:gap-12">

        {/* Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={wow}
            className="w-full max-w-112.5 lg:max-w-full lg:h-100 object-cover rounded-3xl"
            alt="Damilola Stores"
          />
        </div>

        {/* Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start gap-4 lg:gap-6">

          <p className="text-[#000014] text-base lg:text-xl font-bold">
            Who We Are
          </p>

          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-blue-600 text-center md:text-left">
            Damilola Stores
          </h1>

          <p className="text-base lg:text-lg text-center md:text-left">
            Damilola Stores is a customer-focused retail business committed
            to providing quality products and a convenient shopping
            experience. We understand that choosing the right phone, laptop,
            or everyday item matters, which is why we aim to help our
            customers make informed purchasing decisions.
          </p>

          <p className="text-base lg:text-lg text-center md:text-left">
            Our goal is to build a store where customers can shop with
            confidence, enjoy excellent service, and find products that
            suit their needs and budgets.
          </p>

        </div>
      </div>
    </section>
  );
};

export default Page;
