import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ServiceCard from "@/components/ServiceCard";
import TitleImg from "@/assets/mexaclean-logo.webp";
import ScrollAnimation from "@/components/ScrollAnimation";
import Footer from "@/components/Footer";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen w-full px-0 py-2 sm:py-4 flex flex-col items-center space-y-10 bg-gradient-to-b from-rose-25 to-white">
      <ScrollAnimation
        animation="fadeIn"
        duration={800}
        bidirectional={true}
        triggerOnce={false}
      >
        <section id="hero" className="text-center w-full">
          <div className="px-5">
            <h1 className="text-3xl sm:text-4xl font-bold mb-1 text-gray-900">
              <img
                src={TitleImg}
                alt=""
                className="w-2xs mx-auto md:w-sm lg:w-md border-b-1 border-rose-300 mb-8"
              />
            </h1>
          </div>
        </section>
      </ScrollAnimation>

      <div className="w-full py-5 bg-rose-400 mb-5 text-center">
        <ScrollAnimation
          animation="slideRight"
          duration={700}
          delay={100}
          bidirectional={true}
          triggerOnce={false}
        >
          <p className="text-lg py-8 md:py-10 sm:text-xl lg:text-2xl xl:text-3xl font-semibold  text-white text-shadow-xl">
            Locally owned. Family Operated. Always Dedicated.
          </p>
        </ScrollAnimation>
      </div>

      <div className="px-5 py-8 md:py-10">
        <ScrollAnimation
          animation="slideUp"
          duration={600}
          delay={200}
          bidirectional={true}
          triggerOnce={false}
        >
          <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-700">
            Don't stress about the mess — we've got it covered.
          </p>
        </ScrollAnimation>
      </div>

      <div className="text-center w-full bg-rose-400 py-8 md:py-10">
        <ScrollAnimation
          animation="slideLeft"
          duration={700}
          delay={100}
          bidirectional={true}
          triggerOnce={false}
        >
          <section id="aboutPreview">
            <p className="text-sm px-5 sm:text-base lg:text-lg xl:text-xl text-white text-shadow-lg mb-3 leading-relaxed max-w-2xl mx-auto">
              We're a small, independent cleaning team from Mexico, passionate
              about bringing care, reliability, and sparkle to every home we
              clean. Our goal is simple — to make your space feel fresh,
              comfortable, and truly cared for.
            </p>

            <Button
              asChild
              variant="outline"
              className="mt-2 bg-transparent border-2 border-white text-white hover:bg-white hover:text-rose-700 shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-rose-400 lg:text-lg xl:text-xl lg:px-8 lg:py-3"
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
        <section id="servicesPreview" className="w-full px-5 md:px-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-3 sm:mb-4 text-gray-900">
            Our Services:
          </h2>

          <ServiceCard />
        </section>
      </ScrollAnimation>

      <section id="gallery"></section>

      <section id="testimonials"></section>

      <section id="coverage"></section>

      <section id="callToAction" className="text-center"></section>

      <Footer />
    </div>
  );
};

export default Home;
