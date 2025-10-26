import AboutHero from "@/assets/about-hero-2.webp";
import OwnerImg from "@/assets/mexaclean-owner-img.webp";
import CareIcon from "@/assets/heart.webp";
import QualityIcon from "@/assets/badge.webp";
import RespectIcon from "@/assets/trust.webp";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ScrollAnimation from "@/components/ScrollAnimation";
import SEO from "@/components/SEO";

const About: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Mexaclean - Our Story & Values",
    description:
      "Learn about Mexaclean's journey from Mexico to Vancouver, BC. Founded by Pao, we bring Mexican heritage, family values, and exceptional care to professional cleaning services in Lower Mainland & Fraser Valley.",
    url: "https://mexaclean.com/about",
    mainEntity: {
      "@type": "Person",
      name: "Pao",
      jobTitle: "Founder",
      worksFor: {
        "@type": "LocalBusiness",
        name: "Mexaclean",
      },
    },
  };

  return (
    <>
      <SEO
        title="About Mexaclean - Our Story & Mexican Heritage | Vancouver BC Cleaning Services"
        description="Learn about Mexaclean's journey from Mexico to Vancouver, BC. Founded by Pao, we bring Mexican heritage, family values, and exceptional care to professional cleaning services in Lower Mainland & Fraser Valley."
        keywords="about Mexaclean, Mexican cleaning service Vancouver, Pao founder, family owned cleaning, Mexican heritage cleaning, Vancouver cleaning company story, Lower Mainland cleaning services"
        canonical="https://mexaclean.com/about"
        structuredData={structuredData}
      />
      <div className="-mt-25 lg:-mt-30">
        <div>
          <img
            src={AboutHero}
            fetchPriority="high"
            alt="About Mexaclean - Professional cleaning team"
            className="w-full h-auto lg:h-100 xl:h-150 2xl:h-200 object-cover object-center lg:object-bottom"
          />
          <h1 className="text-2xl text-white text-shadow-lg md:text-3xl md:py-10 lg:text-4xl lg:py-15 font-semibold text-center py-5 mb-10 bg-rose-400">
            Learn More About Us
          </h1>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-16 lg:space-y-20 pb-12">
          <ScrollAnimation
            animation="slideRight"
            duration={800}
            bidirectional={true}
            triggerOnce={false}
          >
            <section id="about-intro" className="space-y-4 lg:space-y-6">
              <h2 className="text-2xl lg:text-3xl xl:text-4xl text-rose-800 font-semibold">
                Our Story
              </h2>

              <div className="space-y-4 text-gray-700 text-base sm:text-lg lg:text-xl leading-relaxed">
                <p>
                  At Mexaclean, we take pride in delivering spotless results
                  with a personal touch. As an independent cleaning company
                  rooted in Mexican heritage, we value honesty, consistency, and
                  attention to detail. Our mission is to make every home and
                  workspace feel refreshed, organized, and inviting.
                </p>

                <p>
                  From deep cleans to recurring maintenance, our team approaches
                  every project with care — because a truly clean space goes
                  beyond the surface.
                </p>
              </div>
            </section>
          </ScrollAnimation>

          <ScrollAnimation
            animation="slideLeft"
            duration={800}
            delay={200}
            bidirectional={true}
            triggerOnce={false}
          >
            <section id="about-owner" className="space-y-6">
              <h2 className="text-2xl lg:text-3xl xl:text-4xl text-center text-rose-800 font-semibold">
                Meet the Owner!
              </h2>
              <div className="border-2 border-rose-300 rounded-xl overflow-hidden">
                <div className="flex flex-col lg:flex-row lg:items-center bg-rose-400 p-6 lg:p-8 gap-6 lg:gap-8">
                  <div className="lg:w-1/2 flex justify-center">
                    <img
                      src={OwnerImg}
                      alt="Pao, the founder of Mexaclean"
                      className="w-full max-w-xs lg:max-w-sm rounded-2xl shadow-lg object-cover aspect-square"
                      loading="lazy"
                      width="320"
                      height="320"
                    />
                  </div>
                  <div className="lg:w-1/2">
                    <p className="text-white text-shadow-lg leading-relaxed text-base sm:text-lg lg:text-xl">
                      Hi, I'm Pao, the founder of Mexaclean. After moving from
                      Mexico, I wanted to bring the same pride, care, and warmth
                      I grew up with into my work here. Every clean isn't just
                      about surfaces — it's about helping people feel at home
                      again.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </ScrollAnimation>

          <ScrollAnimation
            animation="fadeIn"
            duration={1000}
            bidirectional={true}
            triggerOnce={false}
          >
            <section id="about-values">
              <div className="bg-rose-300/50 rounded-lg p-6 lg:p-10">
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-stretch space-y-8 lg:space-y-0 lg:space-x-8">
                  <div className="flex flex-col gap-3 items-center text-center flex-1">
                    <div className="flex flex-row gap-2 items-center mb-2">
                      <img src={CareIcon} alt="Care icon" className="size-8" />
                      <h3 className="text-xl lg:text-2xl xl:text-3xl font-semibold text-rose-800">
                        Care
                      </h3>
                    </div>
                    <p className="text-sm lg:text-base xl:text-lg text-gray-700">
                      We treat every home like our own.
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="hidden lg:block w-px bg-rose-400"></div>
                  <div className="lg:hidden w-full h-px bg-rose-400"></div>

                  <div className="flex flex-col gap-3 items-center text-center flex-1">
                    <div className="flex flex-row gap-2 items-center mb-2">
                      <img
                        src={QualityIcon}
                        alt="Quality icon"
                        className="size-8"
                      />
                      <h3 className="text-xl lg:text-2xl xl:text-3xl font-semibold text-rose-800">
                        Quality
                      </h3>
                    </div>
                    <p className="text-sm lg:text-base xl:text-lg text-gray-700">
                      Every detail matters — your space deserves the best.
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="hidden lg:block w-px bg-rose-400"></div>
                  <div className="lg:hidden w-full h-px bg-rose-400"></div>

                  <div className="flex flex-col gap-3 items-center text-center flex-1">
                    <div className="flex flex-row gap-2 items-center mb-2">
                      <img
                        src={RespectIcon}
                        alt="Respect icon"
                        className="size-8"
                      />
                      <h3 className="text-xl lg:text-2xl xl:text-3xl font-semibold text-rose-800">
                        Respect
                      </h3>
                    </div>
                    <p className="text-sm lg:text-base xl:text-lg text-gray-700">
                      We respect your time, privacy, and comfort.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </ScrollAnimation>

          <ScrollAnimation animation="slideUp" duration={800} delay={100}>
            <section id="about-mission" className="space-y-4 lg:space-y-6">
              <h2 className="text-2xl lg:text-3xl xl:text-4xl text-rose-800 font-semibold">
                Our Mission
              </h2>

              <p className="text-gray-700 text-base sm:text-lg lg:text-xl leading-relaxed">
                At Mexaclean, our mission is simple — to make your space shine
                and your life easier. We're passionate about creating calm,
                refreshing environments where families and businesses thrive.
                With each service, we bring honesty, consistency, and a little
                extra care — because cleaning is more than a task, it's our
                craft.
              </p>
            </section>
          </ScrollAnimation>

          <ScrollAnimation animation="scaleUp" duration={600} delay={200}>
            <section id="call-to-action" className="text-center">
              <Button
                className="bg-rose-700 hover:bg-rose-800 focus:bg-rose-800 px-8 py-4 text-lg font-medium text-white"
                asChild
              >
                <Link to="/contact">Get in touch!</Link>
              </Button>
            </section>
          </ScrollAnimation>
        </div>
      </div>
    </>
  );
};

export default About;
