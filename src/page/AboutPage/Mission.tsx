
import { RiTargetFill } from "react-icons/ri";
import { TfiEye } from "react-icons/tfi";

const Mission = () => {
  return (
    <section className="w-full py-10 flex justify-center items-center">
      <div className="w-[90%] max-w-7xl flex justify-center items-center">
        <div className="w-full flex flex-col md:flex-row justify-center items-center gap-6 lg:gap-9">

          {/* Mission */}
          <div className="w-full md:w-1/2 min-h-42.5 rounded-2xl flex gap-4 items-center p-4">
            <div className="text-5xl sm:text-6xl text-blue-600 shrink-0">
              <RiTargetFill />
            </div>

            <div>
              <h2 className="text-2xl lg:text-3xl font-medium text-blue-600 mb-2">
                Our Mission
              </h2>

              <p className="text-sm sm:text-base lg:text-lg">
                To make quality products accessible to our customers through
                dependable service, competitive pricing, and a convenient
                shopping experience.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-1 h-40 bg-blue-600"></div>
          <div className="lg:hidden w-[90%] h-0.5 bg-blue-600"></div>

          {/* Vision */}
          <div className="w-full md:w-1/2 min-h-42.5 rounded-2xl flex gap-4 items-center p-4">
            <div className="text-5xl sm:text-6xl text-blue-600 shrink-0">
              <TfiEye />
            </div>

            <div>
              <h2 className="text-2xl lg:text-3xl font-medium text-blue-600 mb-2">
                Our Vision
              </h2>

              <p className="text-sm sm:text-base lg:text-lg">
                To become a trusted and recognized retail brand known for
                quality, integrity, customer satisfaction, and innovation.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Mission;
