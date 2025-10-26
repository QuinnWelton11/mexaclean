import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuContent,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import NavLogo from "@/assets/mexaclean-nav-logo.webp";

const Navigation: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileServicesTriggerRef = useRef<HTMLButtonElement>(null);

  const serviceItems = [
    { path: "/bathroom-cleaning", label: "Bathroom Cleaning" },
    { path: "/kitchen-cleaning", label: "Kitchen Cleaning" },
    { path: "/all-room-cleaning", label: "All Room Cleaning" },
    { path: "/bedroom-cleaning", label: "Bedroom Cleaning" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Effect to handle clicks outside and ESC key to close services dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      // Check if click is outside the entire navigation menu
      if (
        servicesTriggerRef.current &&
        !servicesTriggerRef.current.contains(target) &&
        !target.closest("[data-radix-navigation-menu-content]") &&
        !target.closest("[data-radix-navigation-menu-trigger]")
      ) {
        // Close dropdown and remove focus
        setIsServicesOpen(false);
        servicesTriggerRef.current.blur();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isServicesOpen) {
        setIsServicesOpen(false);
        servicesTriggerRef.current?.blur();
      }
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isServicesOpen]);

  return (
    <nav className="bg-white shadow-lg w-full border-b border-rose-200 fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center py-3">
          <div className="text-lg sm:text-xl font-bold text-gray-900">
            <Link to="/" className="hover:text-rose-600 transition-colors">
              <img
                src={NavLogo}
                alt="Mexaclean Logo"
                className="max-w-25 md:max-w-30 lg:max-w-40 py-0"
                loading="eager"
                fetchPriority="high"
              />
            </Link>
          </div>

          <div className="hidden md:block">
            <NavigationMenu
              value={isServicesOpen ? "services" : ""}
              onValueChange={(value) => {
                const isOpen = value === "services";
                setIsServicesOpen(isOpen);

                // If dropdown is closing, blur the trigger
                if (!isOpen && servicesTriggerRef.current) {
                  setTimeout(() => {
                    servicesTriggerRef.current?.blur();
                    // Also blur any focused element to ensure no lingering focus
                    if (document.activeElement instanceof HTMLElement) {
                      document.activeElement.blur();
                    }
                  }, 50);
                }
              }}
            >
              <NavigationMenuList className="flex space-x-4">
                {/* Home */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/"
                      className={cn(
                        "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors text-gray-700 hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-1 disabled:pointer-events-none disabled:opacity-50",
                        location.pathname === "/" &&
                          "bg-rose-100 text-rose-800 shadow-sm"
                      )}
                    >
                      Home
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Services Dropdown */}
                <NavigationMenuItem value="services">
                  <NavigationMenuTrigger
                    ref={servicesTriggerRef}
                    className="group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors text-gray-700 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-0 focus:outline-none focus:ring-0 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]]:bg-transparent [&[data-state=open]]:text-gray-700"
                  >
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 md:w-[400px] lg:w-[500px]">
                      <div className="grid gap-1">
                        {serviceItems.map((service) => (
                          <NavigationMenuLink key={service.path} asChild>
                            <Link
                              to={service.path}
                              onClick={() => {
                                setIsServicesOpen(false);
                                // Force blur immediately and after a delay
                                servicesTriggerRef.current?.blur();
                                setTimeout(() => {
                                  servicesTriggerRef.current?.blur();
                                  // Also blur any focused element
                                  if (
                                    document.activeElement instanceof
                                    HTMLElement
                                  ) {
                                    document.activeElement.blur();
                                  }
                                }, 100);
                              }}
                              className={cn(
                                "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800",
                                location.pathname === service.path &&
                                  "bg-rose-100 text-rose-800"
                              )}
                            >
                              <div className="text-sm font-medium leading-none">
                                {service.label}
                              </div>
                              <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                                Professional {service.label.toLowerCase()}{" "}
                                services tailored to your needs.
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* About */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/about"
                      className={cn(
                        "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors text-gray-700 hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-1 disabled:pointer-events-none disabled:opacity-50",
                        location.pathname === "/about" &&
                          "bg-rose-100 text-rose-800 shadow-sm"
                      )}
                    >
                      About
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Contact */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/contact"
                      className={cn(
                        "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors text-gray-700 hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-1 disabled:pointer-events-none disabled:opacity-50",
                        location.pathname === "/contact" &&
                          "bg-rose-100 text-rose-800 shadow-sm"
                      )}
                    >
                      Contact
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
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
              {/* Home */}
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 text-sm font-medium rounded-md transition-colors text-gray-700 hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-inset",
                  location.pathname === "/" && "bg-rose-100 text-rose-800"
                )}
              >
                Home
              </Link>

              {/* Services Submenu for Mobile */}
              <div>
                <button
                  ref={mobileServicesTriggerRef}
                  onClick={() => {
                    setIsMobileServicesOpen(!isMobileServicesOpen);
                    // If closing, blur the button to remove focus
                    if (isMobileServicesOpen) {
                      setTimeout(() => {
                        mobileServicesTriggerRef.current?.blur();
                      }, 100);
                    }
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-md transition-colors text-gray-700 hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-inset"
                >
                  Services
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      isMobileServicesOpen ? "rotate-180" : "rotate-0"
                    )}
                  />
                </button>{" "}
                {isMobileServicesOpen && (
                  <div className="ml-4 mt-1 space-y-1">
                    {serviceItems.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          setIsMobileServicesOpen(false);
                          // Blur the mobile services button to remove focus
                          mobileServicesTriggerRef.current?.blur();
                        }}
                        className={cn(
                          "block px-4 py-2 text-sm rounded-md transition-colors text-gray-600 hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-inset",
                          location.pathname === service.path &&
                            "bg-rose-100 text-rose-800"
                        )}
                      >
                        {service.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* About */}
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 text-sm font-medium rounded-md transition-colors text-gray-700 hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-inset",
                  location.pathname === "/about" && "bg-rose-100 text-rose-800"
                )}
              >
                About
              </Link>

              {/* Contact */}
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 text-sm font-medium rounded-md transition-colors text-gray-700 hover:bg-rose-50 hover:text-rose-700 focus:bg-rose-100 focus:text-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-inset",
                  location.pathname === "/contact" &&
                    "bg-rose-100 text-rose-800"
                )}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
