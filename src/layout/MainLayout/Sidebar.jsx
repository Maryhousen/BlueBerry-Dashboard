import { Link, useLocation } from "react-router-dom";
import {  HiHome,  HiUsers,  HiClipboardList,  HiTruck, HiCog,} from "react-icons/hi";
import logo from "../../assets/logo.jpeg";

const menuItems = [
  {
    id: "الرئيسية",
    name: "الرئيسية",
    icon: HiHome,
    path: "/",
  },
  {
    id: "المستخدمين",
    name: "المستخدمين",
    icon: HiUsers,
    path: "/users",
  },
 
  {
    id: "المشاريع",
    name: "المشاريع",
    icon: HiUsers,
    path: "/users",
  },
 
  {
    id: "ميزانية المشروع",
    name: "ميزانية المشروع",
    icon: HiUsers,
    path: "/users",
  },
 
  {
    id: "الصلاحيات",
    name: "الصلاحيات",
    icon: HiUsers,
    path: "/users",
  },
 
 
];

const Sidebar = ({ collapsed }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside
        className={`fixed top-0 right-0 h-full flex flex-col shadow-xl transition-all duration-300
        ${collapsed ? "w-16" : "w-64"}
        `}      
        style={{ backgroundColor:"#1F3C88" }}
    >
      {/* Logo */}
      <div className="p-4 border-b border-white/20 flex justify-center">
        <img
          src={logo}
          alt="أنظمة المسارات الهندسية"
          className={`object-contain bg-white rounded-xl p-2 transition-all
                ${collapsed ? "w-10 h-10" : "w-24 h-24"}
                `}
        />
      </div>

      {/* Menu */}
    <nav className="flex-1 p-2 space-y-2">

        {menuItems.map((item) => (
            <Link
            key={item.id}
            to={item.path}
            className={`flex items-center py-3 rounded-lg transition-all
                ${
                collapsed
                    ? "justify-center px-0"
                    : "px-4 gap-3"
                }
                ${
                isActive(item.path)
                    ? "bg-white text-black"
                    : "text-white hover:bg-white/10"
                }
            `}
            >
            <item.icon
                className="w-6 h-6 "
                style={{ color: isActive(item.path) ? "#D62828" : "#fff" }}
            />

            {!collapsed && (
                <span className="font-medium whitespace-nowrap">
                {item.name}
                </span>
            )}
            </Link>
        ))}

    </nav>


      {/* Footer */}
      <div className="p-4 border-t border-white/20 text-center text-sm text-white/70">
        © أنظمة المسارات الهندسية
      </div>
    </aside>
  );
};

export default Sidebar;
