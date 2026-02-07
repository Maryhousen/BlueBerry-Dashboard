import React, { useState, useEffect } from "react";
import Sidebar from "../MainLayout/Sidebar";
import { Outlet } from "react-router-dom";

const Layout = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebarCollapse = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  // تغيير عنوان الصفحة
  useEffect(() => {
    document.title = "أنظمة المسارات الهندسية";
  }, []);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Sidebar */}
      <Sidebar collapsed={sidebarCollapsed} />


      {/* Main Content */}
      <div
        className="transition-all duration-300 ease-in-out"
        style={{
          marginRight: sidebarCollapsed ? "4rem" : "16rem",
        }}
      >
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Right Side */}
            <div className="flex items-center gap-4">
              <h1 className="text-sm font-semibold text-gray-700">
                أنظمة المسارات الهندسية
              </h1>
            </div>

            {/* Left Side */}
            <div className="flex items-center gap-3">

              <button
                onClick={toggleSidebarCollapse}
                className="p-2 rounded-md hover:bg-gray-100 transition"
                title={sidebarCollapsed ? "توسيع القائمة" : "طي القائمة"}
              >
                <svg
                  className="w-5 h-5 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4"> <Outlet /></main>
      </div>
    </div>
  );
};

export default Layout;
