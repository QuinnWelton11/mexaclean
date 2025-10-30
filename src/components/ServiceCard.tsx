import { serviceData } from "../data/serviceData";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

// Map service titles to their respective routes
const serviceRoutes: { [key: string]: string } = {
  "Bathroom Cleaning": "/bathroom-cleaning",
  "Kitchen Cleaning": "/kitchen-cleaning",
  "All Rooms Cleaning": "/all-room-cleaning",
  "Bedroom Cleaning": "/bedroom-cleaning",
};

function ServiceCard() {
  return (
    <div className="w-full flex justify-center px-0">
      <section
        id="services"
        className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-6xl w-full"
      >
        {serviceData.map((service: any) => (
          <div
            key={service.id}
            className="bg-white rounded-lg shadow-lg p-4 sm:p-6 border border-gray-200 hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col h-full"
          >
            <div className="flex items-center mb-5">
              <img
                src={service.image}
                alt={service.alt}
                className="w-12 h-12 sm:w-16 sm:h-16 mr-3 sm:mr-4 object-contain flex-shrink-0"
                loading="lazy"
                width="64"
                height="64"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                {service.title}
              </h3>
            </div>
            <ul className="space-y-2 flex-grow">
              {service.services.map((item: string, index: number) => (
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
              className="mt-5 w-full bg-rose-500/90 hover:bg-rose-700/90 text-white text-shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
              asChild
            >
              <Link to={serviceRoutes[service.title] || "/contact"}>
                Learn More About {service.title}
              </Link>
            </Button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default ServiceCard;
