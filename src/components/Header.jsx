import { RiCloseLine, RiMenu4Line } from "@remixicon/react";
import React, { useState } from "react";
import { navItems } from "../constant/data";
import { RemoveScroll } from "react-remove-scroll";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen(!isOpen);
  };
  return (
    <header className="py-5 relative top-0 left-0 w-full bg-heroClr z-40">
      <div className="container flex justify-between items-center">
        {/* logo */}
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden hover:bg-zinc-100 active:scale-95 p-1 rounded-sm transition-all"
            onClick={handleClick}
          >
            {isOpen ? <RiCloseLine size={30} /> : <RiMenu4Line size={30} />}
          </button>

          <a href="#" className="text-3xl font-bold">
            Juvo
          </a>
        </div>
        {/* Mobile Menu */}
        <RemoveScroll enabled={isOpen}>
          <nav
            className={`lg:hidden absolute top-full left-0 max-w-xs bg-white w-full flex  flex-col justify-between h-[calc(100vh-80px)] p-8 -translate-x-[340px] transition-transform duration-200 z-40 ${
              isOpen ? "translate-x-0" : ""
            }`}
          >
            {/* Navlist */}
            <ul className="mx-auto space-y-6 text-center">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            {/* Buttons */}
            <div className="flex justify-center gap-12">
              <a href="#" className="link">
                Login
              </a>
              <a href="#" className="link">
                Sign up
              </a>
            </div>
          </nav>
        </RemoveScroll>
        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-14">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={item.href} className="link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        {/* Desktop buttons */}
        <div className="hidden lg:flex gap-8">
          <a href="#" className="link">
            Login
          </a>
          <a href="#" className="link">
            Sign up
          </a>
        </div>
        {/* Overlay */}
        <div
          className={`lg:hidden bg-zinc-700/50 w-full h-[calc(100vh-80px)] absolute top-full left-0 opacity-0 transition-all duration-300 invisible z-30 ${
            isOpen ? "visible opacity-100" : ""
          }`}
          onClick={handleClick}
        />
      </div>
    </header>
  );
};

export default Header;
