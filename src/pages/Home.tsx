import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ServiceCard from "@/components/ServiceCard";
import TitleImg from "@/assets/mexaclean-logo.webp";
import ScrollAnimation from "@/components/ScrollAnimation";
import SEO from "@/components/SEO";

const Home: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Mexaclean - Professional Cleaning Services Vancouver BC",
    description:
      "Professional residential cleaning services in Vancouver, BC. Family-owned cleaning company with Mexican heritage serving Lower Mainland & Fraser Valley.",
    url: "https://mexaclean.ca/",
    mainEntity: {
      "@type": "LocalBusiness",
      name: "Mexaclean",
      description:
        "Professional residential cleaning services with Mexican heritage",
      serviceType: [
        "Residential Cleaning",
        "Bathroom Cleaning",
        "Kitchen Cleaning",
        "Bedroom Cleaning",
        "Complete Home Cleaning",
      ],
      areaServed: ["Vancouver BC", "Lower Mainland BC", "Fraser Valley BC"],
    },
  };

  return (
    <>
      <SEO
        title="Mexaclean - Professional Cleaning Services Vancouver BC | Lower Mainland & Fraser Valley"
        description="Professional residential cleaning services in Vancouver, BC. Family-owned cleaning company with Mexican heritage serving Lower Mainland & Fraser Valley. Reliable, eco-friendly cleaning for your home."
        keywords="cleaning services Vancouver, house cleaning BC, residential cleaning Lower Mainland, Fraser Valley cleaning, professional cleaners Vancouver, eco-friendly cleaning, Mexican cleaning service, family owned cleaning"
        canonical="https://mexaclean.ca/"
        structuredData={structuredData}
      />
      <div className="w-full flex flex-col items-center space-y-8 bg-gradient-to-b from-rose-25 to-white">
        <ScrollAnimation
          animation="fadeIn"
          duration={800}
          bidirectional={true}
          triggerOnce={false}
        >
          <section id="hero" className="text-center w-full py-6 sm:py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl sm:text-4xl font-bold mb-1 text-gray-900 font-heading">
                <img
                  src={TitleImg}
                  alt="Mexaclean Professional Cleaning Services"
                  className="w-2xs mx-auto md:w-sm lg:w-md border-b-1 border-rose-300 mb-8 "
                  loading="eager"
                  fetchPriority="high"
                />
              </h1>
            </div>
          </section>
        </ScrollAnimation>

        <div className="w-full py-8 md:py-12 bg-rose-400 text-center">
          <ScrollAnimation
            animation="slideRight"
            duration={700}
            delay={100}
            bidirectional={true}
            triggerOnce={false}
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-semibold text-white text-shadow-black/14 text-shadow-lg font-heading">
                Locally owned. Family Operated. Always Dedicated.
              </p>
            </div>
          </ScrollAnimation>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <ScrollAnimation
            animation="slideUp"
            duration={600}
            delay={200}
            bidirectional={true}
            triggerOnce={false}
          >
            <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-700 text-center leading-relaxed">
              Don't stress about the mess — we've got it covered.
            </p>
          </ScrollAnimation>
        </div>

        <div className="text-center w-full bg-rose-400 py-8 md:py-12">
          <ScrollAnimation
            animation="slideLeft"
            duration={700}
            delay={100}
            bidirectional={true}
            triggerOnce={false}
          >
            <section
              id="aboutPreview"
              className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            >
              <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-white text-shadow-black/15 text-shadow-lg mb-6 leading-relaxed">
                We're a small, independent cleaning team from Mexico, passionate
                about bringing care, reliability, and sparkle to every home we
                clean. Our goal is simple — to make your space feel fresh,
                comfortable, and truly cared for.
              </p>

              <Button
                asChild
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-rose-700 shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-rose-400 lg:text-lg xl:text-xl lg:px-8 lg:py-3"
              >
                <Link to="/about">Read More</Link>
              </Button>
            </section>
          </ScrollAnimation>
        </div>

        <ScrollAnimation
          animation="scaleIn"
          duration={800}
          delay={200}
          bidirectional={true}
          triggerOnce={false}
        >
          <section
            id="servicesPreview"
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-8 text-gray-900 font-heading">
              Our Services:
            </h2>

            <ServiceCard />
          </section>
        </ScrollAnimation>
      </div>
    </>
  );
};

export default Home;
