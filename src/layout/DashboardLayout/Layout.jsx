import React, { useState, useEffect } from "react";
import Sidebar from "../MainLayout/Sidebar";
import { Outlet } from "react-router-dom";
import { BellIcon } from "../../shared/components/Icons";

const Layout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Detect screen size
  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(false); // reset collapse on mobile
      }
    };
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  // On desktop: use collapsed state. On mobile: sidebar is an overlay
  const contentMargin = isMobile ? "" : sidebarCollapsed ? "ml-16" : "ml-52";

  return (
    <div className="h-screen bg-slate-50 overflow-hidden">

      {/* ===== Sidebar ===== */}
      {/* Desktop: always visible, collapsible */}
      {/* Mobile: hidden by default, shown as overlay when mobileOpen */}
      <>
        {/* Mobile overlay backdrop */}
        {isMobile && mobileOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-30"
            onClick={() => setMobileOpen(false)}
          />
        )}

        {/* Sidebar wrapper */}
        <div
          className={`
            fixed top-0 left-0 h-full z-40 transition-transform duration-300
            ${isMobile
              ? mobileOpen ? "translate-x-0" : "-translate-x-full"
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

      {/* ===== Main Content ===== */}
      <div className={`h-full flex flex-col transition-all duration-300 ${contentMargin}`}>

        {/* ===== Header ===== */}
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex-shrink-0">
          <div className="flex items-center justify-between gap-6">

            {/* LEFT: Hamburger + Search */}
            <div className="flex items-center gap-3 flex-1 max-w-lg">

              {/* Hamburger — always visible, behavior differs by screen size */}
              <button
                onClick={() => {
                  if (isMobile) {
                    setMobileOpen((prev) => !prev);
                  } else {
                    setSidebarCollapsed((prev) => !prev);
                  }
                }}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-500 flex-shrink-0"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              {/* Search */}
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg
                    focus:outline-none focus:border-slate-400 hover:border-slate-300 transition-colors
                    placeholder-slate-400 shadow-sm"
                />
                <svg
                  className="w-4 h-4 text-slate-400 absolute left-3 top-2.5"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* RIGHT: Lang + Bell + User */}
            <div className="flex items-center gap-3">

              {/* Language - hide on very small screens */}
              <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-600
                hover:bg-slate-100 rounded-lg transition-colors border border-slate-200">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span className="font-medium">العربية</span>
              </button>

              {/* Bell */}
              <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-500">
                <BellIcon className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>

              {/* User */}
              <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition-colors">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
                  style={{ backgroundColor: "#5aac8e" }}>
                  A
                </div>
                <span className="text-sm font-medium text-slate-700 hidden sm:block">Admin User</span>
              </button>

            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;