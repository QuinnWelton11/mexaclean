import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import NavLogo from "@/assets/mexaclean-nav-logo.webp";

const Navigation: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-white shadow-lg w-full border-b border-rose-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center py-3">
          <div className="text-lg sm:text-xl font-bold text-gray-900">
            <Link to="/" className="hover:text-rose-600 transition-colors">
              <img
                src={NavLogo}
                alt=""
                className="max-w-25 md:max-w-30 lg:max-w-40 py-0"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList className="flex space-x-4">
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.path}>
                    <NavigationMenuLink asChild>
                      <Link
                        to={item.path}
                        className={cn(
                          "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors text-gray-700 hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-1 disabled:pointer-events-none disabled:opacity-50",
                          location.pathname === item.path &&
                            "bg-rose-100 text-rose-800 shadow-sm"
                        )}
                      >
                        {item.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="p-2 hover:bg-rose-50 text-gray-700 focus:ring-2 focus:ring-rose-500"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <X className="h-8 w-8" />
              ) : (
                <Menu className="h-8 w-8" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 bg-gray-50 rounded-b-lg mx-2 border-t border-gray-200">
            <div className="flex flex-col space-y-1 p-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "px-4 py-3 text-sm font-medium rounded-md transition-colors text-gray-700 hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-inset",
                    location.pathname === item.path &&
                      "bg-rose-100 text-rose-800"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
