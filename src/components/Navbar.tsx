import { useState } from "react";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header className="fixed top-0 left-0 z-50 w-full bg-[#0d0d0d]/95">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

                <a href="#home" className="text-lg font-bold tracking-tight text-white">
                    trisha delantar
                </a>

                {/* Navbar for desktop */}
                <div className="hidden items-center gap-8 md:flex">
                    <a href="#home" className="text-sm text-gray-400 transition hover:text-white">
                        Home
                    </a>

                    <a href="#about" className="text-sm text-gray-400 transition hover:text-white">
                        About
                    </a>

                    <a href="#projects" className="text-sm text-gray-400 transition hover:text-white">
                        Projects
                    </a>

                    <a href="#skills" className="text-sm text-gray-400 transition hover:text-white">
                        Skills
                    </a>

                    <a href="#contact" className="text-sm text-gray-400 transition hover:text-white">
                        Contact
                    </a>
                </div>

                {/* navbar mobile button ☰*/}
                <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl text-white md:hidden" aria-label="Toggle menu">
                    {menuOpen ? "×" : "☰"}
                </button>
            </nav>

            {/* Navbar for mobile*/}
            {menuOpen && (
                <div className="border-t border-white/10 bg-[#0d0d0d] px-6 pb-6 md:hidden">
                    <div className="flex flex-col  gap-5 pt-5">
                        <a onClick={closeMenu} href="#home" className="text-gray-300 hover:text-white">
                            Home
                        </a>

                        <a onClick={closeMenu} href="#about" className="text-gray-300 hover:text-white">
                            About
                        </a>

                        <a onClick={closeMenu} href="#projects" className="text-gray-300 hover:text-white">
                            Projects
                        </a>

                        <a onClick={closeMenu} href="#skills" className="text-gray-300 hover:text-white">
                            Skills
                        </a>

                        <a onClick={closeMenu} href="#contact" className="text-gray-300 hover:text-white">
                            Contact
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;