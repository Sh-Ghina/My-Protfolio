import './NavBar.css';
import NavItems from './NavItems.jsx';
import { useTheme } from "./ThemeContext.jsx";
import { MdOutlineLightMode, MdOutlineNightlightRound } from 'react-icons/md';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";
import { useState } from 'react';

const NavBar = ({ logo, navItems }) => {
    const { theme, setTheme } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);
    const closeMenu = () => setMenuOpen(false);

    return (
        <nav>
            <h1>{logo}</h1>

            <div className="menu-icon" onClick={toggleMenu}>
                {menuOpen ? <IoMdClose /> : <GiHamburgerMenu />}
            </div>

            <div className={`items ${menuOpen ? "open" : ""}`}>
                <ul>
                    {navItems?.map((item, index) => (
                        <li key={index} onClick={closeMenu}>
                            <NavItems href={item.href} content={item.content} />
                        </li>
                    ))}
                </ul>
            </div>

            <div className='mode' onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                {theme === "light" ? <MdOutlineNightlightRound /> : <MdOutlineLightMode />}
            </div>
        </nav>
    );
};

export default NavBar;
