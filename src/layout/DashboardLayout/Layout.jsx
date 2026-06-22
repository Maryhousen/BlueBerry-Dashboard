import React, { useState, useEffect } from "react";
import Sidebar from "../MainLayout/Sidebar";
import { Outlet } from "react-router-dom";
import { BellIcon } from "../../shared/components/Icons";
import { useNavigate } from "react-router-dom";

const Layout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile]                 = useState(false);
  const [mobileOpen, setMobileOpen]             = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) setSidebarCollapsed(false);
    };
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const contentMargin = isMobile
    ? ""
    : sidebarCollapsed
    ? "mr-16"
    : "mr-[220px]";

  return (
    <div className="h-screen overflow-hidden bg-[#F0F4FA]">

      {/* ── Sidebar ── */}
      <>
        {/* Mobile overlay */}
        {isMobile && mobileOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-30"
            onClick={() => setMobileOpen(false)}
          />
        )}

        <div
          className={`
            fixed top-0 right-0 h-full z-40 transition-transform duration-300
            ${isMobile
              ? mobileOpen ? "translate-x-0" : "translate-x-full"
              : "translate-x-0"
            }
          `}
        >
          <Sidebar
            collapsed={!isMobile && sidebarCollapsed}
            onClose={() => setMobileOpen(false)}
          />
        </div>
      </>

      {/* ── Main ── */}
      <div className={`h-full flex flex-col transition-all duration-300 ${contentMargin}`}>

        {/* ── Header ── */}
        <header className="bg-white border-b border-[#C8D8EE] px-6 py-3 flex-shrink-0">
          <div className="flex items-center justify-between gap-6">

            {/* LEFT: Hamburger + Search */}
            <div className="flex items-center gap-3 flex-1 max-w-lg">

              {/* Hamburger */}
              <button
                onClick={() => {
                  if (isMobile) setMobileOpen((prev) => !prev);
                  else setSidebarCollapsed((prev) => !prev);
                }}
                className="p-2 rounded-lg text-[#3F5E8C] hover:bg-[#E8EFF8] transition-colors flex-shrink-0"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

            </div>

            {/* RIGHT: Lang + Bell + User */}
            <div className="flex items-center gap-3">

              {/* Bell */}
              <button  onClick={() => navigate("/notifications")} className="relative p-2 rounded-lg text-[#3F5E8C] hover:bg-[#E8EFF8] transition-colors">
                <BellIcon className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>

              {/* User */}
              <button
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#E8EFF8] transition-colors"
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#3F5E8C] text-white text-sm font-semibold flex-shrink-0">
                  A
                </div>
                <span
                  className="text-sm font-medium hidden sm:block text-[#3F5E8C]"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  المدير
                </span>
              </button>

            </div>
          </div>
        </header>

        {/* ── Page Content ── */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#F0F4FA]">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default Layout;