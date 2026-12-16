import { FaPhone } from "react-icons/fa6";
import {  IoClose, IoLocationOutline, IoTimeOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";

import { NavLink } from "react-router-dom";

import { useEffect, useState } from "react";

function Navbar(){
        const [isSticky, setIsSticky] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
    return(
        
        <>
           

            <div className="w-full">
    <nav className="bg-[#4d0607] text-[#e6c777] hidden lg:flex flex-wrap items-center justify-between text-shadow-black p-4 sm:px-6 lg:px-10 py-4 w-full">
        <div className="w-full max-w-7xl mx-auto p-4 sm:px-6 lg:px-10">
            <div className="flex flex-row items-center sm:justify-between">
                <div>
                    <ul className="flex flex-row items-center gap-6 text-[#e6c777]">
                        <li className="flex items-center gap-2">
                            <IoLocationOutline />
                            <span className="text-base">Bihta, Patna</span>
                        </li>

                        <li className="flex items-center gap-2">
                            <FaPhone />
                            <span className="text-base">+91 6207841176</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <ul>
                        <li className="text-[#e6c777] text-base font-medium cursor-pointer">
                            Grace in Every Gem
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </nav>

    {isSticky && <div className="h-[80px]"></div>}

    <nav
        className={`bg-[#4d0607] py-4 w-full ${
            isSticky ? "fixed top-0 left-0 z-50 shadow-lg" : "relative"
        }`}
    >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-row items-center justify-between">
            <div>
                <img src="/image/grownidhi-logo.png" alt="" height="70" width="120" />
            </div>

            <ul className="hidden lg:flex flex-row items-center justify-center gap-6">
                {[
                    { name: "HOME", path: "/" },
                    { name: "ABOUT", path: "/about" },
                    { name: "COLLECTIONS", path: "/collections" },
                    { name: "BLOG", path: "/blog" },
                    { name: "CONTACT", path: "/contact" },
                ].map((item) => (
                    <li key={item.path}>
                        <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                                `relative inline-block text-[13px] font-medium transition-all duration-300
                                hover:text-[#e6c777]
                                after:content-[''] after:absolute after:left-0 after:-bottom-1
                                after:h-[2px] after:bg-[#e6c777] after:transition-all after:duration-300
                                ${isActive ? "text-[#e6c777] after:w-full" : "text-white after:w-0 hover:after:w-full"}`
                            }
                        >
                            {item.name}
                        </NavLink>
                    </li>
                ))}
            </ul>

            <div className="hidden lg:flex gap-6">
                <NavLink
                    to="/login"
                    className="bg-[#4d0607] text-[#e6c777] border border-[#e6c777] shadow-md hover:bg-[#e6c777] hover:text-black transition-all duration-300 px-6 py-2 rounded-xl"
                >
                    Sign In
                </NavLink>
            </div>

            <button
                onClick={() => setShowMenu(!showMenu)}
                className="lg:hidden bg-[#4d0607] text-[#e6c777] text-2xl border border-[#e6c777] shadow-md hover:bg-[#e6c777] hover:text-black transition-all duration-300 px-4 py-2 rounded-xl"
            >
                {showMenu ? <IoClose /> : <GiHamburgerMenu />}
            </button>
        </div>

        {showMenu && (
            <div className="lg:hidden bg-[#4d0607] shadow-md fixed top-[64px] left-0 w-full z-40">
                <ul className="flex flex-col items-start gap-5 px-6 py-6 font-bold">
                    {[
                        { name: "HOME", path: "/" },
                        { name: "ABOUT", path: "/about" },
                        { name: "COLLECTIONS", path: "/collections" },
                        { name: "BLOG", path: "/blog" },
                        { name: "CONTACT", path: "/contact" },
                    ].map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                onClick={() => setShowMenu(false)}
                                className={({ isActive }) =>
                                    `relative inline-block text-[13px] font-medium transition-all duration-300
                                    hover:text-[#e6c777]
                                    after:content-[''] after:absolute after:left-0 after:-bottom-1
                                    after:h-[2px] after:bg-[#e6c777] after:transition-all after:duration-300
                                    ${isActive ? "text-[#e6c777] after:w-full" : "text-white after:w-0 hover:after:w-full"}`
                                }
                            >
                                {item.name}
                            </NavLink>
                        </li>
                    ))}

                    <li className="w-full pt-2">
                        <NavLink
                            to="/login"
                            onClick={() => setShowMenu(false)}
                            className="block w-full text-center bg-[#4d0607] text-[#e6c777] border border-[#e6c777] shadow-md hover:bg-[#e6c777] hover:text-black transition-all duration-300 px-6 py-3 rounded-xl"
                        >
                            Sign In
                        </NavLink>
                    </li>
                </ul>
            </div>
        )}
    </nav>
</div>    
        </>


   )
        
    
}
export default Navbar;