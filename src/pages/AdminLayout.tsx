import React, { useEffect, useState } from "react";
import { useNavigate, Outlet, Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    const authToken = localStorage.getItem("admin_auth");

    if (!authToken) {
      navigate("/admin-login");
      return;
    }

    setIsLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    navigate("/admin-login");
  };

  const isActive = (path: string) => location.pathname === path;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                Mexaclean Admin
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <Link
                to="/admin/dashboard"
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive("/admin/dashboard")
                    ? "bg-rose-100 text-rose-700"
                    : "text-gray-700 hover:text-rose-600 hover:bg-gray-100"
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/admin/contacts"
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive("/admin/contacts")
                    ? "bg-rose-100 text-rose-700"
                    : "text-gray-700 hover:text-rose-600 hover:bg-gray-100"
                }`}
              >
                Contacts
              </Link>
              <Link
                to="/admin/services"
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive("/admin/services")
                    ? "bg-rose-100 text-rose-700"
                    : "text-gray-700 hover:text-rose-600 hover:bg-gray-100"
                }`}
              >
                Services
              </Link>
              <Link
                to="/"
                className="text-gray-600 hover:text-gray-900 text-sm"
              >
                View Site
              </Link>
              <Button
                onClick={handleLogout}
                className="bg-gray-600 hover:bg-gray-700"
                size="sm"
              >
                Logout
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-1">
              <Link
                to="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive("/admin/dashboard")
                    ? "bg-rose-100 text-rose-700"
                    : "text-gray-700 hover:text-rose-600 hover:bg-gray-100"
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/admin/contacts"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive("/admin/contacts")
                    ? "bg-rose-100 text-rose-700"
                    : "text-gray-700 hover:text-rose-600 hover:bg-gray-100"
                }`}
              >
                Contacts
              </Link>
              <Link
                to="/admin/services"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive("/admin/services")
                    ? "bg-rose-100 text-rose-700"
                    : "text-gray-700 hover:text-rose-600 hover:bg-gray-100"
                }`}
              >
                Services
              </Link>
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-rose-600 hover:bg-gray-100"
              >
                View Site
              </Link>
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full mt-2 bg-gray-600 hover:bg-gray-700"
              >
                Logout
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
