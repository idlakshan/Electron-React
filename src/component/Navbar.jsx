import React from 'react';
import logo from '../assets/images/Img_NOM_Logo.png';
import adminIcon from '../assets/images/Img_Admin.png';
import switchIcon from '../assets/icons/Icon_Switch.png';
import keyboardIcon from '../assets/icons/Icon_Keyboard_ON.png';
import logoutIcon from '../assets/icons/Icon_Logout.png';

const Navbar = () => {
    return (
        <nav className="w-full h-[10vh] bg-transparent backdrop-blur-sm">
            <div className="container mx-auto px-4 h-full flex justify-between items-center">
                <a href="#" className="flex items-center">
                    <img src={logo} alt="Logo" className="h-10 w-[85px]" />
                </a>
                <div className="flex items-center gap-4 text-sm">
                    <div id="datetime" className="whitespace-nowrap">DateTime</div>

                    <div className="flex items-center px-3 py-1 rounded-lg gap-2 bg-white/80 shadow-md backdrop-blur-sm cursor-pointer">
                        <img src={adminIcon} alt="admin-logo" className="h-[35px]" />
                        <span className="text-black">Admin</span>
                    </div>

                    <div className="flex items-center px-2 py-1 rounded-lg gap-2 bg-white/80 shadow-md backdrop-blur-sm cursor-pointer">
                        <img src={switchIcon} alt="switch" className="h-[35px]" />
                    </div>

                    <div className="flex items-center px-2 py-1 rounded-lg gap-2 bg-white/80 shadow-md backdrop-blur-sm cursor-pointer">
                        <img src={keyboardIcon} alt="keyboard" className="h-[35px]" />
                    </div>

                    <div id="btn_logout" className="flex items-center px-2 py-1 rounded-lg gap-2 bg-white/80 shadow-md backdrop-blur-sm cursor-pointer">
                        <img src={logoutIcon} alt="logout" className="h-[35px]" />
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
