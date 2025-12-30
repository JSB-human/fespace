"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, TreePine } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isCompanyPage = pathname === "/company";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "회사소개", href: "#about" },
    { name: "사업안내", href: "#services" },
    { name: "홍보센터", href: "#projects" },
    { name: "문의하기", href: "#contact" },
  ];

  const shouldUseDarkTheme = isScrolled || isCompanyPage;

  return (
    <nav
      className={`fixed w-full text-xl z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Link href="/">
              {shouldUseDarkTheme ? (
                <img
                  src="/(주)미래생태공간(KW).png"
                  alt="logo"
                  width={200}
                  height={200}
                />
              ) : (
                <img src="/fes_white.png" alt="logo" width={200} height={200} />
              )}
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`font-medium hover:text-emerald-500 transition-colors ${
                  shouldUseDarkTheme
                    ? "text-slate-600"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${
                shouldUseDarkTheme ? "text-slate-900" : "text-white"
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-xl animate-in fade-in slide-in-from-top-4">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-2 text-slate-700 font-medium hover:bg-emerald-50 hover:text-emerald-600 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
