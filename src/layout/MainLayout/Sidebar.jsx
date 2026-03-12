import { Link, useLocation } from "react-router-dom";
import {
  DashboardIcon,
  TeacherIcon,
  StudentIcon,
  UsersIcon,
  CreditCardIcon,
  SwapIcon,
  BellIcon,
  CalendarIcon,
  DocumentIcon,
  SettingsIcon,
  LogoutIcon,
  BookIcon,
} from "../../shared/components/Icons";

const menuItems = [
  { id: "Dashboard",                  name: "Dashboard",                  icon: DashboardIcon,  path: "/" },
  { id: "Teachers",                   name: "Teachers",                   icon: TeacherIcon,    path: "/teachers" },
  { id: "Students",                   name: "Students",                   icon: StudentIcon,    path: "/students" },
  { id: "Groups",                     name: "Groups",                     icon: UsersIcon,      path: "/groups" },
  { id: "Subscriptions",              name: "Subscriptions",              icon: CreditCardIcon, path: "/subscriptions" },
  { id: "Subscription Verification",  name: "Subscription Verification",  icon: SwapIcon,       path: "/subscription-verification" },
  { id: "Announcements",              name: "Announcements",              icon: BellIcon,       path: "/announcements" },
  { id: "Sessions",                   name: "Sessions",                   icon: CalendarIcon,   path: "/sessions" },
  { id: "Reports",                    name: "Reports",                    icon: DocumentIcon,   path: "/reports" },
  { id: "Settings",                   name: "Settings",                   icon: SettingsIcon,   path: "/settings" },
];

const Sidebar = ({ collapsed, onClose }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <aside
      dir="ltr"
      className={`h-full flex flex-col bg-white border-r border-slate-200 transition-all duration-300
        ${collapsed ? "w-16" : "w-52"}`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-100">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: "#5aac8e" }}
        >
          <BookIcon className="w-6 h-6 text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-[#5aac8e] text-lg">حصة</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.id}
              to={item.path}
              onClick={onClose}
              className={`flex items-center rounded-xl transition-all duration-150
                ${collapsed ? "justify-center p-3" : "px-3 py-2.5 gap-3"}
                ${active
                  ? "bg-[#5aac8e] text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                }`}
            >
              <item.icon
                className={`w-5 h-5 flex-shrink-0 ${active ? "text-white" : "text-[#1a1a1a]"}`}
              />
              {!collapsed && (
                <span className="text-sm font-medium leading-tight">
                  {item.name}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-4 pt-2 border-t border-slate-100">
        <button
          className={`w-full flex items-center rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-500 transition-all
            ${collapsed ? "justify-center p-3" : "px-3 py-2.5 gap-3"}`}
        >
          <LogoutIcon className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;