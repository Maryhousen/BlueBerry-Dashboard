import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import { useAuth } from "../../context/AuthContext";
import {
  DashboardIcon, TrendingUpIcon, PackageIcon, FolderIcon,LogoutIcon,
  UsersIcon, CreditCardIcon, TagIcon, SettingsIcon,
  WorkersIcon
} from "../../shared/components/Icons";

const menuItems = [
  { id: "dashboard",  label: "الرئيسية",          icon: <DashboardIcon   className="w-[18px] h-[18px]" />, path: "/"          },
  { id: "orders",     label: "الطلبات",           icon: <TrendingUpIcon  className="w-[18px] h-[18px]" />, path: "/orders"    },
  // { id: "drivers",    label: "متابعة الطلبات",    icon: <WorkersIcon     className="w-[18px] h-[18px]" />, path: "/drivers"     },
  { id: "products",   label: "المنتجات",          icon: <PackageIcon     className="w-[18px] h-[18px]" />, path: "/products"  },
  { id: "categories", label: "التصنيفات",         icon: <FolderIcon      className="w-[18px] h-[18px]" />, path: "/categories"},
  { id: "users",      label: "العملاء",            icon: <UsersIcon       className="w-[18px] h-[18px]" />, path: "/users"     },
  { id: "banners",    label: "البانرات",          icon: <CreditCardIcon  className="w-[18px] h-[18px]" />, path: "/banners"   },
  { id: "discounts",  label: "كودات الخصم",       icon: <TagIcon         className="w-[18px] h-[18px]" />, path: "/discounts" },
  { id: "settings",   label: "الإعدادات",          icon: <SettingsIcon    className="w-[18px] h-[18px]" />, path: "/settings"  },
];

const Sidebar = ({ collapsed = false, onClose }) => {
  const location = useLocation();
  const navigate  = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside
      dir="rtl"
      className={`
        flex flex-col h-full min-h-screen
        bg-white border-l border-[#C8D8EE]
        transition-all duration-300
        ${collapsed ? "w-16" : "w-[220px]"}
      `}
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      {/* ── Logo ── */}
      <div className="flex flex-col items-center py-6 px-4 border-b border-[#C8D8EE]">
        <img
          src={logo}
          alt="سمارت بيزنس"
          className={`object-contain transition-all duration-300 ${collapsed ? "w-8 h-8" : "w-24 h-24"}`}
        />
      </div>

      {/* ── Nav ── */}
      <nav className="flex flex-col gap-0.5 flex-1 overflow-y-auto py-3 px-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.id}
              to={item.path}
              title={collapsed ? item.label : ""}
              className={`
                flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm
                transition-all duration-150 no-underline
                ${collapsed ? "justify-center" : "justify-start"}
                ${
                  isActive
                    ? "bg-[#3F5E8C] text-white font-bold shadow-[0_2px_8px_rgba(63,94,140,0.3)]"
                    : "text-[#3F5E8C] font-medium hover:bg-[#E8EFF8]"
                }
              `}
            >
              {item.icon}
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* ── Logout ── */}
      <div className="flex flex-col gap-1 px-2 pb-4 pt-2 border-t border-[#C8D8EE]">
        <button
          onClick={handleLogout}
          title={collapsed ? "تسجيل الخروج" : ""}
          className={`
            flex items-center gap-2 w-full py-2.5 rounded-xl
            bg-[#3F5E8C] hover:bg-[#2d4569]
            text-white text-sm font-bold
            shadow-[0_2px_8px_rgba(63,94,140,0.35)]
            transition-colors duration-150 border-none cursor-pointer
            ${collapsed ? "justify-center" : "justify-center"}
          `}
          style={{ fontFamily: "'Cairo', sans-serif" }}
        >
          <LogoutIcon className="w-[16px] h-[16px]" />
          {!collapsed && <span>تسجيل الخروج</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;