import BedroomHero from "@/assets/bedroom-clean-hero.webp";
import Checkmark from "@/assets/checked.webp";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ScrollAnimation from "@/components/ScrollAnimation";
import StaggeredList from "@/components/StaggeredList";
import SEO from "@/components/SEO";

function BedroomCleaning() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Professional Bedroom Cleaning Services",
    description:
      "Deep bedroom cleaning services in Vancouver, BC. Professional cleaning of bedrooms, closets, and sleeping areas. Serving Lower Mainland & Fraser Valley with eco-friendly products.",
    provider: {
      "@type": "LocalBusiness",
      name: "Mexaclean",
      areaServed: ["Vancouver BC", "Lower Mainland BC", "Fraser Valley BC"],
    },
    serviceType: "Bedroom Cleaning",
    url: "https://mexaclean.com/bedroom-cleaning",
  };

  return (
    <>
      <SEO
        title="Professional Bedroom Cleaning Services Vancouver BC | Mexaclean"
        description="Expert bedroom cleaning services in Vancouver, BC. Deep cleaning of bedrooms, closets & sleeping areas. Eco-friendly products. Serving Lower Mainland & Fraser Valley. Get your free quote today!"
        keywords="bedroom cleaning Vancouver, professional bedroom cleaning BC, deep bedroom cleaning Lower Mainland, Fraser Valley bedroom cleaning, closet cleaning service, sleeping area cleaning Vancouver, bedroom dusting BC"
        canonical="https://mexaclean.com/bedroom-cleaning"
        structuredData={structuredData}
      />
      <div className="-mt-10 lg:-mt-9">
        <section id="bedroom-hero">
          <img
            src={BedroomHero}
            fetchPriority="high"
            alt="Professional bedroom cleaning service hero image"
            className="w-full h-60 md:h-80 lg:h-100 xl:h-150 2xl:h-200 object-cover object-center"
          />
          <ScrollAnimation
            animation="fadeIn"
            duration={800}
            bidirectional={true}
            triggerOnce={false}
          >
            <div className="bg-rose-400 text-lg md:text-xl lg:text-2xl text-center text-white font-semibold py-8 md:py-10">
              <h1>Peaceful Bedroom Cleaning</h1>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                Mexaclean creates a serene and clean sanctuary for your rest. We
                carefully clean every surface in your bedroom with gentle,
                effective methods that ensure your personal space remains fresh,
                dust-free, and beautifully maintained.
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
            id="bedroom-included"
            className="bg-rose-400 py-8 text-white mb-10"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-center text-xl mb-8">What's Included:</h2>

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
                      Dusting of all surfaces, nightstands, and dressers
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
                      Bed making and linen straightening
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
                      Vacuuming carpets and cleaning hard floors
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
                      Mirror and window cleaning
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
                      Organizing and light tidying of personal items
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
              <h2 className="text-2xl font-semibold text-gray-900">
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
                  <em className="font-semibold">Gentle Care: </em>
                  Respectful handling of personal belongings and delicate items.
                </p>
              </div>

              <div className="bg-rose-400 rounded-lg p-6 flex items-start gap-4 text-white">
                <img
                  src={Checkmark}
                  alt=""
                  className="w-8 h-8 flex-shrink-0 shadow-emerald-950/25 shadow-lg rounded-full"
                />
                <p className="text-sm sm:text-base">
                  <em className="font-semibold">Allergen Reduction: </em>
                  Thorough dust removal for better sleep quality.
                </p>
              </div>

              <div className="bg-rose-400 rounded-lg p-6 flex items-start gap-4 text-white">
                <img
                  src={Checkmark}
                  alt=""
                  className="w-8 h-8 flex-shrink-0 shadow-emerald-950/25 shadow-lg rounded-full"
                />
                <p className="text-sm sm:text-base">
                  <em className="font-semibold">Privacy Respected: </em>
                  Professional discretion in your most personal space.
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

export default BedroomCleaning;
