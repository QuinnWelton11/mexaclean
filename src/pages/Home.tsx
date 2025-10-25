import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ServiceCard from "@/components/ServiceCard";
import TitleImg from "@/assets/mexaclean-logo.webp";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen w-full px-0 py-2 sm:py-4 flex flex-col items-center space-y-10 bg-gradient-to-b from-rose-25 to-white">
      <section id="hero" className="text-center w-full px-5">
        <h1 className="text-3xl sm:text-4xl font-bold mb-1 text-gray-900">
          <img
            src={TitleImg}
            alt=""
            className="w-2xs mx-auto md:w-sm lg:w-md"
          />
        </h1>
        <p className="text-lg sm:text-xl font-semibold mb-5 text-gray-900">
          Locally owned. Family Operated. Always Dedicated.
        </p>
        <p className="text-base sm:text-lg text-gray-700">
          Don't stress about the mess — we've got it covered.
        </p>
      </section>

      <section id="aboutPreview" className="text-center w-full px-5 md:px-0">
        <p className="text-sm sm:text-base text-gray-700 mb-3 leading-relaxed max-w-2xl mx-auto">
          We're a small, independent cleaning team from Mexico, passionate about
          bringing care, reliability, and sparkle to every home we clean. Our
          goal is simple — to make your space feel fresh, comfortable, and truly
          cared for.
        </p>

        <Button
          asChild
          className="mt-4 bg-rose-700 hover:bg-rose-800 text-white shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
        >
          <Link to="/about">Read More</Link>
        </Button>
      </section>

      <section id="servicesPreview" className="w-full px-5 md:px-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3 sm:mb-4 text-gray-900">
          Our Services:
        </h2>

        <ServiceCard />
      </section>

      <section id="gallery"></section>

      <section id="testimonials"></section>

      <section id="coverage"></section>

      <section id="callToAction" className="mt-6 text-center"></section>
    </div>
  );
};

export default Home;
