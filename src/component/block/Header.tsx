
import { useState } from "react";
import dam from "../../assets/IMG/AJdf4-removebg-preview.png";
import { MdCancel, MdOutlineMenu } from "react-icons/md";
import { NavLink } from "react-router-dom";

const Header = () => {
  const [show, setShow] = useState(false);

  const dropdown = () => {
    setShow(!show);
  };

  const closeMenu = () => {
    setShow(false);
  };

  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `transition-all duration-300 hover:text-cyan-400 ${
      isActive ? "text-cyan-400" : "text-white"
    }`;

  return (
    <header className="fixed top-0 z-50 flex h-20 w-full items-center justify-center bg-[#061325] shadow-lg">

      <div className="flex w-[90%] max-w-7xl items-center justify-between">

        {/* Logo */}
        <NavLink to="/" onClick={closeMenu}>
          <img
            src={dam}
            alt="Damilola Stores logo"
            className="w-32 object-contain transition-transform duration-300 hover:scale-105 sm:w-40 lg:w-52"
          />
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 text-lg font-medium text-white lg:flex xl:gap-12 xl:text-xl">
          <NavLink to="/" className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/about" className={linkStyle}>
            About
          </NavLink>

          <NavLink to="/shop" className={linkStyle}>
            Product
          </NavLink>

          <NavLink to="/contact" className={linkStyle}>
            Contact
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={dropdown}
          aria-label={show ? "Close menu" : "Open menu"}
          aria-expanded={show}
          className="rounded-lg p-2 text-3xl text-white transition-colors duration-300 hover:bg-white/10 hover:text-cyan-400 lg:hidden"
        >
          {show ? <MdCancel /> : <MdOutlineMenu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 top-full w-full overflow-hidden bg-[#061325] shadow-xl transition-all duration-300 ease-in-out lg:hidden ${
          show
            ? "max-h-80 border-t border-white/10 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-5 px-[5%] py-6 text-lg font-medium">
          <NavLink to="/" onClick={closeMenu} className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu} className={linkStyle}>
            About
          </NavLink>

          <NavLink to="/shop" onClick={closeMenu} className={linkStyle}>
            Product
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu} className={linkStyle}>
            Contact
          </NavLink>
        </nav>
      </div>

    </header>
  );
};

export default Header;
