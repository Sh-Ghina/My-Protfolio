import NavItems from './NavItems.jsx';
import { useTheme } from "./ThemeContext.jsx";
import { MdOutlineLightMode, MdOutlineNightlightRound } from 'react-icons/md';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";
import { useState } from 'react';

const NavBar = ({ logo, navItems, isHome = true }) => {
    const { theme, setTheme } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);
    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="fixed left-1/2 top-3 z-50 flex w-[calc(100%-1.5rem)] max-w-7xl -translate-x-1/2 items-center justify-between rounded-2xl border border-white/60 bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur dark:border-gray-700 dark:bg-gray-900/90 sm:w-[calc(100%-3rem)] sm:px-5">
            <a href={isHome ? '#home' : '/'} className="text-lg font-bold">{logo}</a>

            <button type="button" aria-label="Toggle navigation" className="text-2xl sm:hidden" onClick={toggleMenu}>
                {menuOpen ? <IoMdClose /> : <GiHamburgerMenu />}
            </button>

            <div className={`${menuOpen ? 'block' : 'hidden'} absolute left-0 right-0 top-full mt-2 rounded-2xl bg-white p-3 shadow-lg dark:bg-gray-900 sm:static sm:mt-0 sm:block sm:bg-transparent sm:p-0 sm:shadow-none dark:sm:bg-transparent`}>
                <ul className="flex flex-col items-center gap-2 sm:flex-row sm:gap-1">
                    {navItems?.map((item, index) => (
                        <li key={index} onClick={closeMenu}>
                            <NavItems href={item.href} content={item.content} />
                        </li>
                    ))}
                </ul>
            </div>

            <button type="button" aria-label="Toggle color theme" className="rounded-full p-2 text-xl hover:bg-gray-100 dark:hover:bg-gray-800" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                {theme === "light" ? <MdOutlineNightlightRound /> : <MdOutlineLightMode />}
            </button>
        </nav>
    );
};

export default NavBar;
