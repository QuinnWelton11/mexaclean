import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Credits from "./pages/Credits";
import Bathrooms from "./pages/BathroomCleaning";
import Kitchen from "./pages/KitchenCleaning";
import AllRooms from "./pages/AllRoomCleaning";
import Bedrooms from "./pages/BedroomCleaning";
import AdminLogin from "./pages/AdminLogin";
import AdminLayout from "./pages/AdminLayout";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminContacts from "./pages/AdminContacts";
import AdminServices from "./pages/AdminServices";
import "./App.css";
import Footer from "@/components/Footer";

function App() {
  return (
    <div className="overflow-x-hidden">
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route
            path="/*"
            element={
              <>
                <Navigation />
                <main className="min-h-screen bg-gray-50 pt-25 lg:pt-30">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/credits" element={<Credits />} />
                    <Route path="/bathroom-cleaning" element={<Bathrooms />} />
                    <Route path="/kitchen-cleaning" element={<Kitchen />} />
                    <Route path="/all-room-cleaning" element={<AllRooms />} />
                    <Route path="/bedroom-cleaning" element={<Bedrooms />} />
                  </Routes>
                </main>
                <Footer />
              </>
            }
          />

          {/* Admin Login (No Navigation/Footer) */}
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* Admin Routes (Protected with Admin Layout) */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="contacts" element={<AdminContacts />} />
            <Route path="services" element={<AdminServices />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
