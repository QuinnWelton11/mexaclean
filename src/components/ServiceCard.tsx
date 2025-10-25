import { serviceData } from "../data/serviceData.js";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

function ServiceCard() {
  return (
    <div className="w-full flex justify-center px-0">
      <section
        id="services"
        className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-6xl w-full"
      >
        {serviceData.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-lg shadow-lg p-4 sm:p-6 border border-gray-200 hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col h-full"
          >
            <div className="flex items-center mb-5">
              <img
                src={service.image}
                alt={service.alt}
                className="w-12 h-12 sm:w-16 sm:h-16 mr-3 sm:mr-4 object-contain flex-shrink-0"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                {service.title}
              </h3>
            </div>
            <ul className="space-y-2 flex-grow">
              {service.services.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span
                    className="text-lime-600 mr-2 text-sm font-bold"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span className="text-gray-700 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              className="mt-5 w-full bg-rose-700 hover:bg-rose-800 text-white shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
              asChild
            >
              <Link to="/services">{service.title} Cleaning Details</Link>
            </Button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default ServiceCard;
