import KitchenHero from "@/assets/kitchen-clean-hero.webp";
import Checkmark from "@/assets/checked.webp";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ScrollAnimation from "@/components/ScrollAnimation";
import StaggeredList from "@/components/StaggeredList";
import SEO from "@/components/SEO";

function KitchenCleaning() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Professional Kitchen Cleaning Services",
    description:
      "Deep kitchen cleaning services in Vancouver, BC. Professional cleaning of appliances, countertops, cabinets, and backsplashes. Serving Lower Mainland & Fraser Valley with eco-friendly products.",
    provider: {
      "@type": "LocalBusiness",
      name: "Mexaclean",
      areaServed: ["Vancouver BC", "Lower Mainland BC", "Fraser Valley BC"],
    },
    serviceType: "Kitchen Cleaning",
    url: "https://mexaclean.com/kitchen-cleaning",
  };

  return (
    <>
      <SEO
        title="Professional Kitchen Cleaning Services Vancouver BC | Mexaclean"
        description="Expert kitchen cleaning services in Vancouver, BC. Deep cleaning of appliances, countertops, cabinets & backsplashes. Eco-friendly products. Serving Lower Mainland & Fraser Valley. Get your free quote!"
        keywords="kitchen cleaning Vancouver, professional kitchen cleaning BC, deep kitchen cleaning Lower Mainland, Fraser Valley kitchen cleaning, appliance cleaning service, countertop cleaning Vancouver, cabinet cleaning BC"
        canonical="https://mexaclean.com/kitchen-cleaning"
        structuredData={structuredData}
      />
      <div className="-mt-10 lg:-mt-9">
        <section id="kitchen-hero">
          <img
            src={KitchenHero}
            fetchPriority="high"
            alt="Professional kitchen cleaning service hero image"
            className="w-full h-60 md:h-80 lg:h-100 xl:h-150 2xl:h-200 object-cover object-center"
          />
          <ScrollAnimation
            animation="fadeIn"
            duration={800}
            bidirectional={true}
            triggerOnce={false}
          >
            <div className="bg-rose-400 text-lg md:text-xl lg:text-2xl text-center text-white font-semibold py-8 md:py-10 font-heading">
              <h1>Professional Kitchen Cleaning</h1>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                Mexaclean transforms your kitchen into a spotless culinary
                haven. We deep clean every surface, appliance, and corner with
                meticulous attention to detail, ensuring your kitchen is
                hygienic, fresh, and ready for your next meal.
              </p>
            </div>
          </ScrollAnimation>
        </section>

        <ScrollAnimation
          animation="slideUp"
          duration={800}
          bidirectional={true}
          triggerOnce={false}
          threshold={0.2}
        >
          <section
            id="kitchen-included"
            className="bg-rose-400 py-8 text-white mb-10"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-center text-xl mb-8 font-heading">
                What's Included:
              </h2>

              <div className="bg-rose-100 text-black rounded-lg p-6">
                <StaggeredList
                  delay={400}
                  animation="slideUp"
                  className="space-y-4"
                >
                  <li className="flex items-start">
                    <span
                      className="text-lime-600 mr-3 text-sm font-bold flex-shrink-0"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span className="text-gray-700">
                      Deep cleaning of countertops, sinks, and backsplashes
                    </span>
                  </li>

                  <li className="flex items-start">
                    <span
                      className="text-lime-600 mr-3 text-sm font-bold flex-shrink-0"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span className="text-gray-700">
                      Interior and exterior cleaning of all appliances
                    </span>
                  </li>

                  <li className="flex items-start">
                    <span
                      className="text-lime-600 mr-3 text-sm font-bold flex-shrink-0"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span className="text-gray-700">
                      Cabinet fronts, handles, and drawer cleaning
                    </span>
                  </li>

                  <li className="flex items-start">
                    <span
                      className="text-lime-600 mr-3 text-sm font-bold flex-shrink-0"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span className="text-gray-700">
                      Floor mopping and grease removal
                    </span>
                  </li>

                  <li className="flex items-start">
                    <span
                      className="text-lime-600 mr-3 text-sm font-bold flex-shrink-0"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span className="text-gray-700">
                      Sanitizing surfaces and emptying trash
                    </span>
                  </li>
                </StaggeredList>
              </div>
            </div>
          </section>
        </ScrollAnimation>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <ScrollAnimation
            animation="slideUp"
            duration={800}
            bidirectional={false}
            delay={200}
            threshold={0.3}
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 font-heading">
                Why Choose Mexaclean?
              </h2>
            </div>

            <StaggeredList
              delay={500}
              animation="bounceUp"
              className="space-y-6 text-shadow-black/20 text-shadow-md"
            >
              <div className="bg-rose-400 rounded-lg p-6 flex items-start gap-4 text-white">
                <img
                  src={Checkmark}
                  alt=""
                  className="w-8 h-8 flex-shrink-0 shadow-emerald-950/25 shadow-lg rounded-full"
                />
                <p className="text-sm sm:text-base">
                  <em className="font-semibold">Food-Safe Cleaning: </em>
                  Specialized products safe for food preparation areas.
                </p>
              </div>

              <div className="bg-rose-400 rounded-lg p-6 flex items-start gap-4 text-white">
                <img
                  src={Checkmark}
                  alt=""
                  className="w-8 h-8 flex-shrink-0 shadow-emerald-950/25 shadow-lg rounded-full"
                />
                <p className="text-sm sm:text-base">
                  <em className="font-semibold">Appliance Expertise: </em>
                  Professional cleaning of ovens, microwaves, and refrigerators.
                </p>
              </div>

              <div className="bg-rose-400 rounded-lg p-6 flex items-start gap-4 text-white">
                <img
                  src={Checkmark}
                  alt=""
                  className="w-8 h-8 flex-shrink-0 shadow-emerald-950/25 shadow-lg rounded-full"
                />
                <p className="text-sm sm:text-base">
                  <em className="font-semibold">Grease & Grime Removal: </em>
                  Effective elimination of built-up kitchen residue.
                </p>
              </div>

              <div className="text-center mt-8">
                <Button
                  className="bg-rose-600 hover:bg-rose-700 px-8 py-3 text-white font-medium"
                  asChild
                >
                  <Link to="/contact">Contact Us Today</Link>
                </Button>
              </div>
            </StaggeredList>
          </ScrollAnimation>
        </section>
      </div>
    </>
  );
}

export default KitchenCleaning;
