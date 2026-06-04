import { MdDashboard, MdShoppingBag, MdPeople, MdRestaurantMenu } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
      const menuClass = ({ isActive }) =>
        `flex cursor-pointer items-center rounded-xl p-4  space-x-2
        ${isActive ? 
            "text-hijau bg-green-200 font-extrabold" : 
            "text-gray-600 hover:text-hijau hover:bg-green-200 hover:font-extrabold"
        }`


  
  return (
    <div id="sidebar" className="flex min-h-screen w-90 flex-col bg-white p-10 shadow-lg">
      
      {/* Logo Section */}
      <div id="sidebar-logo" className="flex flex-col">
        <span id="logo-title" className="font-poppins text-[48px] text-gray-900 leading-tight">
          Sedap<b id="logo-dot" className="text-hijau">.</b>
        </span>
        <span id="logo-subtitle" className="font-semibold text-gray-400 font-barlow">
          Modern Admin Dashboard
        </span>
      </div>

      {/* List Menu Section */}
      <div id="sidebar-menu" className="mt-10 flex-1">
        <ul id="menu-list" className="space-y-3">
          <li>
            <NavLink
            id="menu-1"
            to="/"
             className={menuClass}
             >
              <MdDashboard className="mr-4 text-xl" />
              <span>Dashboard</span>
            </NavLink>
          </li>

          <li>
            <NavLink 
            id="menu-2"
            to="/Orders"
             className={menuClass}>
              <MdShoppingBag className="mr-4 text-xl" />
              <span>Orders</span>
            </NavLink>
          </li>

          <li>
            <NavLink 
            id="menu-3" 
            to="/Customers"
            className={menuClass}>
              <MdPeople className="mr-4 text-xl" />
              <span>Customers</span>
            </NavLink>
          </li>

          <li>
            <NavLink 
            id="menu-4"
            to="/Menu"
             className="flex items-center cursor-pointer rounded-xl p-4 font-barlow font-medium text-gray-600 hover:bg-green-200 hover:text-hijau hover:font-extrabold transition-all">
              <MdRestaurantMenu className="mr-4 text-xl" />
              <span>Menu</span>
            </NavLink>
          </li>
          
        </ul>
      </div>

      {/* Footer Section (Update Terbaru sesuai Tabel) */}
      <div id="sidebar-footer" className="mt-auto">
        <div id="footer-card" className="bg-hijau px-4 py-2 rounded-md shadow-lg mb-10 flex items-center relative">
          <div id="footer-text" className="text-white text-sm flex-1">
            <span>Please organize your menus through button below!</span>
            <div id="add-menu-button" className="flex justify-center items-center p-2 mt-3 bg-white rounded-md space-x-2 cursor-pointer shadow-sm">
               <FaPlus className="text-gray-600" size={12} />
               <span className="text-gray-600 flex items-center font-bold">Add Menus</span>
            </div>
          </div>
          <img 
            id="footer-avatar" 
            src="https://avatar.iran.liara.run/public/28" 
            className="w-20 rounded-full border-4 border-white shadow-md ml-2"
            alt="Wawa tar"
          />
        </div>
        
        <div className="space-y-1 text-center">
          <span id="footer-brand" className="font-bold text-gray-400 text-sm block">
            Sedap Restaurant Admin Dashboard
          </span>
          <p id="footer-copyright" className="font-light text-gray-400 text-xs">
            &copy; 2025 All Right Reserved
          </p>
        </div>
      </div>

    </div>
  );
}