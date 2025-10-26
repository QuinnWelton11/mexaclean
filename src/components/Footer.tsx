import LogoImg from "@/assets/mexaclean-nav-logo.webp";
import EmailIcon from "@/assets/email.webp";
import InstaIcon from "@/assets/instagram.webp";
import WhatsAppIcon from "@/assets/whatsapp.webp";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full border-t-2 border-b-2 border-rose-300 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <section
          id="contact-info"
          className="flex flex-col md:flex-row md:justify-between md:items-center space-y-6 md:space-y-0"
        >
          <div className="flex justify-center lg:justify-start min-w-0">
            <img src={LogoImg} alt="" className="h-10 w-auto max-w-full" />
          </div>

          <ul className="flex flex-row gap-x-4 sm:gap-x-6 justify-center min-w-0">
            <li className="whitespace-nowrap">
              <Link to="/" className="hover:text-rose-600 transition-colors">
                Home
              </Link>
            </li>
            <li className="whitespace-nowrap">
              <Link
                to="/about"
                className="hover:text-rose-600 transition-colors"
              >
                About
              </Link>
            </li>
            <li className="whitespace-nowrap">
              <Link
                to="/contact"
                className="hover:text-rose-600 transition-colors"
              >
                Contact
              </Link>
            </li>
            <li className="whitespace-nowrap">
              <Link
                to="/credits"
                className="hover:text-rose-600 transition-colors"
              >
                Credits
              </Link>
            </li>
          </ul>

          <div className="flex flex-row gap-x-3 sm:gap-x-4 justify-center lg:justify-end min-w-0">
            <Link to="https://instagram.com/ptcleaning_service">
              <img
                src={InstaIcon}
                alt="Instagram"
                className="size-8 hover:opacity-75 transition-opacity cursor-pointer shadow-rose-700/20 shadow-md rounded-md"
              />
            </Link>
            <img
              src={WhatsAppIcon}
              alt="WhatsApp"
              className="size-8 hover:opacity-75 transition-opacity cursor-pointer shadow-emerald-700/20 shadow-md rounded-md"
            />
            <img
              src={EmailIcon}
              alt="Email"
              className="size-8 hover:opacity-75 transition-opacity cursor-pointer shadow-sky-700/20 shadow-md rounded-md"
            />
          </div>
        </section>
      </div>
    </footer>
  );
}
export default Footer;
