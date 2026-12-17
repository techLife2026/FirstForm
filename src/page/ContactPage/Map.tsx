
import { useState } from "react";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import { SlLocationPin } from "react-icons/sl";

const Map = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setStatus("Please enter your full name");
      return;
    }

    if (!form.email.trim()) {
      setStatus("Please enter your email");
      return;
    }

    if (!form.email.includes("@")) {
      setStatus("Please enter your email correctly");
      return;
    }

    setLoading(true);
    setStatus("Sending...");

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzrL0Zsxdc5yyOg-6hzhuAYfVsesZX5v5ZfjOBQZiH3JX8eje308RKrEv9I25vZgtA/exec",
        {
          method: "POST",
          body: JSON.stringify(form),
        }
      );

      const result = await response.json();

      if (result.success) {
        setStatus("Message sent successfully!");
        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus("Message failed. Please try again.");
      }
    } catch {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full min-h-screen py-16 bg-white flex justify-center items-center">
      <div className="w-[90%] max-w-7xl flex flex-col-reverse md:flex-row gap-10 items-start">

        {/* Contact Information and Form */}
        <div className="w-full md:w-1/2 flex flex-col gap-8">

          {/* Contact Information */}
          <div className="w-full rounded-3xl flex flex-col gap-7 justify-center items-start p-6 sm:p-8 bg-[#EAF4FD]">

            <div className="flex items-center gap-5">
              <IoCallOutline className="text-3xl lg:text-4xl shrink-0" />
              <div>
                <h2 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Call Us
                </h2>
                <p className="text-sm sm:text-base lg:text-lg text-[#000000a9]">
                  +234 806 154 0653
                </p>
                <p className="text-sm sm:text-base text-[#000000a9]">
                  Mon - Sat, 8AM - 8PM
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <MdOutlineEmail className="text-3xl lg:text-4xl shrink-0" />
              <div>
                <h2 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Email
                </h2>
                <p className="text-sm sm:text-base lg:text-lg text-[#000000a9] break-all">
                  damilolasakaismail@gmail.com
                </p>
                <p className="text-sm sm:text-base text-[#000000a9]">
                  We reply within 24 hours
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <SlLocationPin className="text-3xl lg:text-4xl shrink-0" />
              <div>
                <h2 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Visit Our Store
                </h2>
                <p className="text-sm sm:text-base lg:text-lg text-[#000000a9]">
                  No 46 Ikingishin street, Ado-Ekiti
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="w-full rounded-3xl flex flex-col gap-6 p-6 sm:p-8 bg-[#F8F9F9]"
          >
            <div>
              <h2 className="font-bold text-2xl lg:text-3xl">
                Send Us a Message
              </h2>

              <p className="text-sm sm:text-base lg:text-lg mt-2">
                Fill out the form below and we'll get back to you shortly.
              </p>
            </div>

            <div className="w-full flex flex-col gap-5">

              {/* Full Name */}
              <div className="w-full flex flex-col gap-2">
                <label className="font-medium text-base sm:text-lg">
                  Full Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter Your full Name"
                  className="border-2 w-full border-[#80808075] h-13 px-3 rounded-lg outline-none focus:border-blue-500"
                  required
                />
              </div>

              {/* Email */}
              <div className="w-full flex flex-col gap-2">
                <label className="font-medium text-base sm:text-lg">
                  Email Address <span className="text-red-500">*</span>
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter Your email address"
                  className="border-2 w-full border-[#80808075] h-13 px-3 rounded-lg outline-none focus:border-blue-500"
                  required
                />
              </div>

              {/* Subject */}
              <div className="w-full flex flex-col gap-2">
                <label className="font-medium text-base sm:text-lg">
                  Select What You Want <span className="text-red-500">*</span>
                </label>

                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="border-2 w-full border-[#80808075] h-13 px-3 rounded-lg outline-none focus:border-blue-500"
                >
                  <option value="">Select a Phone or Laptop</option>
                  <option value="phone">Phone</option>
                  <option value="Laptop">Laptop</option>
                  <option value="acceessories">Accessories</option>
                </select>
              </div>

              {/* Message */}
              <div className="w-full flex flex-col gap-2">
                <label className="font-medium text-base sm:text-lg">
                  Message <span className="text-red-500">*</span>
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  required
                  className="border-2 w-full border-[#80808075] min-h-32 p-3 rounded-lg outline-none focus:border-blue-500 resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-13 bg-[#006DFD] text-white font-medium text-lg rounded-lg transition-all duration-300 hover:bg-blue-600 disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {status && (
                <p className="text-center text-sm sm:text-base font-medium">
                  {status}
                </p>
              )}

            </div>
          </form>
        </div>

        {/* Video */}
        <div className="w-full md:w-1/2 md:sticky md:top-24 flex justify-center items-center">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-75 sm:h-100 md:h-125 lg:h-150 rounded-2xl object-cover"
          >
            <source src="/dami.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

      </div>
    </section>
  );
};

export default Map;
