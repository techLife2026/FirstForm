// import React from 'react'
// AKfycbzrL0Zsxdc5yyOg-6hzhuAYfVsesZX5v5ZfjOBQZiH3JX8eje308RKrEv9I25vZgtA
// https://script.google.com/macros/s/AKfycbzrL0Zsxdc5yyOg-6hzhuAYfVsesZX5v5ZfjOBQZiH3JX8eje308RKrEv9I25vZgtA/exec
// AMD6O4JUQH7BBALOTU6O4WMLRP33233N

import { FaFacebook, FaPhoneAlt } from "react-icons/fa";
import logo from "../../assets/IMG/AJdf4-removebg-preview.png";
import { MdEmail } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";
import { BiLogoInstagramAlt } from "react-icons/bi";
import { FaSquareWhatsapp } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full bg-[#061325] text-white">
      <div className="mx-auto w-[90%] max-w-7xl py-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Logo Section */}
          <div className="flex flex-col items-start gap-4">
            <img
              src={logo}
              alt="Damilola Stores logo"
              className="w-40 sm:w-48 object-contain"
            />

            <div className="flex flex-wrap items-center gap-3 text-sm text-[#ffffffc4]">
              <p>Phones</p>
              <span className="h-1 w-1 rounded-full bg-white" />
              <p>Laptops</p>
              <span className="h-1 w-1 rounded-full bg-white" />
              <p>More</p>
            </div>

            <p className="text-sm leading-6 tracking-wide text-[#ffffffc4]">
              Quality Tech | Great Prices | Your Satisfaction Our Priority
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="mb-1 text-xl font-semibold">Quick Links</h4>

            {["Home", "Phones", "Laptops", "Accessories", "Other Gadgets"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="w-fit text-[#ffffffc4] transition-all duration-300 hover:translate-x-2 hover:text-cyan-400"
                >
                  {item}
                </a>
              )
            )}
          </div>

          {/* Contact Us */}
          <div className="flex flex-col gap-4">
            <h4 className="mb-1 text-xl font-semibold">Contact Us</h4>

            <a
              href="tel:+2348101234879"
              className="flex items-center gap-3 text-sm text-[#ffffffc4] transition-colors hover:text-cyan-400"
            >
              <FaPhoneAlt className="shrink-0 text-xl" />
              <span>+234 810 123 4879</span>
            </a>

            <a
              href="mailto:damilolasakaismail@gmail.com"
              className="flex items-center gap-3 break-all text-sm text-[#ffffffc4] transition-colors hover:text-cyan-400"
            >
              <MdEmail className="shrink-0 text-xl" />
              <span>damilolasakaismail@gmail.com</span>
            </a>

            <div className="flex items-center gap-3 text-sm text-[#ffffffc4]">
              <IoLocationSharp className="shrink-0 text-xl" />
              <span>Nationwide Delivery</span>
            </div>
          </div>

          {/* Follow Us */}
          <div className="flex flex-col items-start gap-4">
            <h4 className="text-xl font-semibold">Follow Us</h4>

            <div className="flex items-center gap-5 text-3xl text-white">
              <a
                href="#"
                aria-label="Facebook"
                className="transition-all duration-300 hover:-translate-y-1 hover:text-cyan-400"
              >
                <FaFacebook />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="transition-all duration-300 hover:-translate-y-1 hover:text-cyan-400"
              >
                <BiLogoInstagramAlt />
              </a>

              <a
                href="#"
                aria-label="WhatsApp"
                className="transition-all duration-300 hover:-translate-y-1 hover:text-cyan-400"
              >
                <FaSquareWhatsapp />
              </a>
            </div>

            <p className="max-w-52 text-sm leading-6 text-[#ffffffc4]">
              Stay connected for the latest deals and updates.
            </p>
          </div>

        </div>

        {/* Divider */}
        <hr className="my-10 border-white/20" />

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-[#ffffffc4] sm:flex-row sm:text-left">
          <p>
            &copy; 2026 Damilola Stores. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <p>Shop Smart</p>
            <span className="h-1 w-1 rounded-full bg-white" />
            <p>Stay Connected</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
