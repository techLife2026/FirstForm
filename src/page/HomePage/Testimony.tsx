
import { LiaShippingFastSolid } from "react-icons/lia";
import {
  MdOutlineGppGood,
  MdOutlineSupportAgent,
} from "react-icons/md";
import { VscTerminalSecure } from "react-icons/vsc";
import { GoStarFill } from "react-icons/go";


const Testimony = () => {
  const services = [
    {
      title: "Genuine Products",
      description: "100% original and brand new",
      icon: <MdOutlineGppGood />,
    },
    {
      title: "Secure payment",
      description: "Multiple payment options",
      icon: <VscTerminalSecure />,
    },
    {
      title: "Fast & Relable delivery",
      description: "Get your order on time",
      icon: <LiaShippingFastSolid />,
    },
    {
      title: "24/7 Customer Support",
      description: "We're here to help",
      icon: <MdOutlineSupportAgent />,
    },
  ];

const testimonials = [
  {
    name: "Tunda A.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
    review: "Great service and authentic products. My iPhone arrived in perfect condition!",
  },
  {
    name: "Blessing O.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300",
    review: "The laptop I bought is exactly as described. Fast delivery too!",
  },
  {
    name: "Joshua H.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",
    review: "Best prices and excellent customer support. Highly recommended!",
  },
];

  return (
    <section className="w-full min-h-screen flex justify-center items-center py-12 md:py-16">

      <div className="w-[90%] max-w-7xl flex flex-col gap-12">

        {/* Why Choose Us */}
        <div className="w-full flex flex-col gap-7">

          <div className="flex flex-col gap-3 text-center md:text-left">
            <h1 className="text-[#000014] text-3xl sm:text-4xl lg:text-5xl font-bold">
              Why Choose Us?
            </h1>

            <p className="text-blue-500 text-base sm:text-xl lg:text-2xl">
              We make tech shopping simple, safe and enjoyable
            </p>
          </div>

          {/* Service Cards */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {services.map((service) => (
              <div
                key={service.title}
                className="w-full min-h-[115px] p-4 rounded-2xl flex items-center gap-4 [box-shadow:0_0_4px_gray]"
              >
                <div className="text-5xl sm:text-6xl text-blue-600 shrink-0">
                  {service.icon}
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="font-medium text-base sm:text-lg text-[#000014]">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-base text-gray-600">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Customer Testimonials */}
        <div className="w-full flex flex-col gap-7">

          <div className="flex flex-col gap-3 text-center md:text-left">
            <h1 className="text-[#000014] text-3xl sm:text-4xl lg:text-5xl font-bold">
              What Our Customers Say
            </h1>

            <p className="text-blue-500 text-base sm:text-xl lg:text-2xl">
              Real poeple, Real experiences.
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {testimonials.map((customer) => (
              <div
                key={customer.name}
                className="w-full min-h-[170px] p-4 rounded-2xl flex items-center gap-4 [box-shadow:0_0_3px_#b8b6b6]"
              >
                {/* Customer Image */}
                <div className="shrink-0">
                  <img
                    src={customer.image}
                    alt={customer.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover"
                  />
                </div>

                {/* Customer Review */}
                <div className="flex flex-col gap-3 min-w-0">

                  <div className="flex flex-wrap items-center gap-1">
                    <p className="text-black font-medium text-base sm:text-lg">
                      {customer.name}
                    </p>

                    <div className="flex items-center text-yellow-500 text-sm">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <GoStarFill key={index} />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#000014] leading-relaxed">
                    "{customer.review}"
                  </p>

                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimony;
