"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { COMPANY } from "@/lib/constants";
import { ChevronDown } from "lucide-react";

interface NavItem {
  href?: string;
  label: string;
  children?: { href: string; label: string; description?: string }[];
}

const NAV_ITEMS: NavItem[] = [
  { href: "/services", label: "Services" },
  {
    label: "Solutions",
    children: [
      { href: "/tools", label: "GEM Library", description: "55+ AI tools & automation solutions" },
      { href: "/industries", label: "Industries", description: "Solutions for 10+ industry verticals" },
      { href: "/case-studies", label: "Case Studies", description: "Real results from real clients" },
    ],
  },
  {
    label: "Resources",
    children: [
      { href: "/resources", label: "Blog & Insights", description: "Guides, trends & best practices" },
      { href: "/mindsphere", label: "MAB Mindsphere", description: "Weekly AI automation newsletter" },
      { href: "/assessment", label: "AI Assessment", description: "Score your automation maturity" },
    ],
  },
  { href: "/about", label: "About" },
];

function DropdownMenu({
  items,
  isOpen,
}: {
  items: { href: string; label: string; description?: string }[];
  isOpen: boolean;
}) {
  if (!isOpen) return null;
  return (
    <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="block px-4 py-3 hover:bg-gray-50 transition-colors group"
        >
          <div className="text-sm font-medium text-gray-800 group-hover:text-secondary">{item.label}</div>
          {item.description && (
            <div className="text-xs text-gray-500 mt-0.5">{item.description}</div>
          )}
        </Link>
      ))}
    </div>
  );
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isActive = (item: NavItem): boolean => {
    if (item.href) return pathname === item.href;
    return item.children?.some((c) => pathname === c.href) ?? false;
  };

  return (
    <nav
      ref={navRef}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-lg shadow-lg" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group flex-shrink-0">
            <img
              src="/logo.svg"
              alt={COMPANY.name}
              className="h-12 w-auto transform group-hover:scale-105 transition-transform"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="relative">
                {item.href ? (
                  <Link
                    href={item.href}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      isActive(item)
                        ? "text-secondary bg-secondary/10"
                        : "text-gray-700 hover:text-secondary hover:bg-gray-100"
                    )}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      isActive(item)
                        ? "text-secondary bg-secondary/10"
                        : "text-gray-700 hover:text-secondary hover:bg-gray-100"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform",
                        openDropdown === item.label && "rotate-180"
                      )}
                    />
                  </button>
                )}
                {item.children && (
                  <DropdownMenu
                    items={item.children}
                    isOpen={openDropdown === item.label}
                  />
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link href="/calculator">
              <Button variant="outline" size="default">
                ROI Calculator
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="gradient" size="default">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 bg-white">
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <div key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "block px-4 py-3 rounded-lg text-sm font-medium transition-all",
                        pathname === item.href
                          ? "text-secondary bg-secondary/10"
                          : "text-gray-700 hover:bg-gray-100"
                      )}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-2">
                        {item.label}
                      </div>
                      {item.children?.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            "block px-6 py-2.5 rounded-lg text-sm transition-all",
                            pathname === child.href
                              ? "text-secondary bg-secondary/10"
                              : "text-gray-600 hover:bg-gray-100"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </>
                  )}
                </div>
              ))}
              <div className="pt-4 px-4 space-y-2 border-t border-gray-100 mt-2">
                <Link href="/calculator" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" size="default" className="w-full">
                    ROI Calculator
                  </Button>
                </Link>
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <Button variant="gradient" size="default" className="w-full">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
