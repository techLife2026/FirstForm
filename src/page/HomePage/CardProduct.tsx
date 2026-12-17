
import { IoBookmarkOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
import { url } from "../../utils/api";
import axios from "axios";

interface CardProduct {
  id: string;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

const ProductCard = () => {
  const [product, setProduct] = useState<CardProduct[]>([]);

  useEffect(() => {
    axios
      .get(`${url}/products`)
      .then((res) => {
        setProduct(res.data);
        console.log("products", res.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <section className="w-full min-h-screen py-12 bg-[#d7d5d5] flex flex-col items-center">
      <h4 className="text-xl md:text-2xl mb-8 font-medium">Our Products</h4>

      <div className="w-[90%] max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {product.map((pro) => (
          <div
            key={pro.id}
            className="bg-white rounded-xl p-4 min-w-0 flex flex-col justify-between shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="flex justify-between items-center w-full">
              <h5 className="p-1 px-2 rounded-md border border-[#E8E8E8] text-xs">
                New Season
              </h5>

              <IoBookmarkOutline className="text-xl cursor-pointer" />
            </div>

            <div className="w-full h-52 flex justify-center items-center my-4">
              <img
                src={pro.image}
                className="max-w-full max-h-full object-contain"
                alt={pro.title}
              />
            </div>

            <div className="flex flex-col gap-2 items-center mb-4">
              <h5 className="text-base font-bold text-center line-clamp-2">
                {pro.title}
              </h5>

              <h5 className="text-sm text-center text-gray-600">
                {pro.category}
              </h5>

              <p className="text-xs text-center text-[#959596] line-clamp-3">
                {pro.description}
              </p>

              <h5 className="text-xl font-bold text-center">
                ${pro.price}
              </h5>
            </div>

            <div className="w-full flex items-center justify-between text-sm">
              <div className="flex gap-2 items-center">
                <span>Rating:</span>
                <span className="text-orange-500">
                  {pro.rating.rate}
                </span>
              </div>

              <div className="flex gap-2 items-center">
                <span>Count:</span>
                <span className="text-orange-500">
                  {pro.rating.count}
                </span>
              </div>
            </div>

            <button className="w-full p-2 bg-orange-400 cursor-pointer hover:bg-orange-600 transition-colors duration-300 rounded-md mt-4 text-white">
              Add To Cart
            </button>
          </div>
        ))}

      </div>
    </section>
  );
};

export default ProductCard;
