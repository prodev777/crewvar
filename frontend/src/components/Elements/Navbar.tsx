import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "../../assets/images/Home/logo.png";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
    
    const toggleMobileMenu = () => {
        setMobileMenuOpen(prevState => !prevState);
    };

    return (
        <div className="px-2 xs:px-6 py-5 justify-between rounded-xl items-center relative z-30">
            <div className="flex items-center justify-between">
                {/* Logo */}
                <div className="font-bold">
                    <Link to="/">
                        <img src={logo} alt="Crewvar Logo" className="h-[30px] sm:h-[40px] md:h-[50px] lg:h-[60px] w-auto" />
                    </Link>
                </div>

                {/* Desktop Menu - Empty space where Sign In/Sign Up buttons were */}
                <div className="hidden lg:flex text-secondary text-lg items-auto">
                    {/* Sign In/Sign Up buttons removed - using "Join Now" button instead */}
                </div>

                {/* Mobile Hamburger Menu */}
                <div className="lg:hidden">
                    <button
                        onClick={toggleMobileMenu}
                        className="text-orange-500 hover:text-orange-600 transition-colors"
                    >
                        {mobileMenuOpen ? <HiX className="w-6 h-6 sm:w-8 sm:h-8" /> : <HiMenu className="w-6 h-6 sm:w-8 sm:h-8" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown - Empty since Sign In/Sign Up buttons removed */}
            {mobileMenuOpen && (
                <div className="lg:hidden absolute top-full right-0 mt-2 w-48 bg-[#B9F3DF] border border-[#069B93]/20 rounded-xl shadow-xl z-50">
                    <div className="py-3">
                        <div className="px-4 py-2 text-center text-gray-500 text-sm">
                            Use "Join Now" button below
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;