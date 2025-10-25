import AboutHero from "@/assets/about-hero-2.webp";
import OwnerImg from "@/assets/mexaclean-owner-img.webp";
import CareIcon from "@/assets/heart.webp";
import QualityIcon from "@/assets/badge.webp";
import RespectIcon from "@/assets/trust.webp";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ScrollAnimation from "@/components/ScrollAnimation";

const About: React.FC = () => {
  return (
    <div className="min-h-screen w-full mb-20">
      <div>
        <img
          src={AboutHero}
          fetchPriority="high"
          alt="About Mexaclean hero image"
          className="w-full h-auto lg:h-100 xl:h-150 2xl:h-200 object-cover object-center lg:object-bottom"
        />
        <h1 className="text-2xl text-white text-shadow-lg md:text-3xl md:py-10 lg:text-4xl lg:py-15 font-semibold text-center py-5 mb-10 bg-rose-400">
          Learn More About Us
        </h1>
      </div>

      <div className="2xl:max-w-6/8 xl:text-xl mx-auto space-y-10 md:space-y-25 lg:space-y-30">
        <ScrollAnimation
          animation="slideRight"
          duration={800}
          bidirectional={true}
          triggerOnce={false}
        >
          <section
            id="about-intro"
            className="flex flex-col justify-center px-3 md:px-5 lg:px-8 space-y-3 xl:space-y-6"
          >
            <h2 className="text-xl xl:text-3xl text-rose-800">Our Story</h2>

            <p>
              At Mexaclean, we take pride in delivering spotless results with a
              personal touch. As an independent cleaning company rooted in
              Mexican heritage, we value honesty, consistency, and attention to
              detail. Our mission is to make every home and workspace feel
              refreshed, organized, and inviting.
            </p>

            <p>
              From deep cleans to recurring maintenance, our team approaches
              every project with care — because a truly clean space goes beyond
              the surface.
            </p>
          </section>
        </ScrollAnimation>

        <ScrollAnimation
          animation="slideLeft"
          duration={800}
          delay={200}
          bidirectional={true}
          triggerOnce={false}
        >
          <section id="about-owner" className="space-y-5">
            <h2 className="text-xl xl:text-3xl text-center text-rose-800 font-semibold">
              Meet the Owner!
            </h2>
            <div className="border-2 border-solid border-rose-300 m-1 md:m-5 rounded-xl">
              <div className="flex flex-col md:flex-row md:items-center py-5 m-1 bg-rose-400 gap-6 rounded-xl">
                <div className="md:w-1/2 flex justify-center">
                  <img
                    src={OwnerImg}
                    alt="Pao, the founder of Mexaclean"
                    className="w-full px-5 md:pl-4 max-w-xs rounded-full shadow-lg"
                  />
                </div>
                <div className="md:w-1/2 md:mr-20">
                  <p className="text-white text-shadow-lg leading-relaxed px-6 md:px-0">
                    Hi, I'm Pao, the founder of Mexaclean. After moving from
                    Mexico, I wanted to bring the same pride, care, and warmth I
                    grew up with into my work here. Every clean isn't just about
                    surfaces — it's about helping people feel at home again.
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
            <div
              id="values-wrapper"
              className="flex flex-col justify-between items-stretch w-full px-5 md:flex-row md:space-y-0 space-y-8 bg-rose-300/50 py-8"
            >
              <div className="flex flex-col gap-3 items-center text-center flex-1">
                <div className="flex flex-row gap-2 items-center xl:mb-3">
                  <img src={CareIcon} alt="Care icon" className="size-8" />
                  <h3 className="text-lg xl:text-2xl font-semibold text-rose-800">
                    Care
                  </h3>
                </div>
                <p className="text-sm xl:text-[18px] text-gray-700">
                  We treat every home like our own.
                </p>
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px h-24 bg-rose-400 mx-4"></div>
              <div className="md:hidden w-full h-px bg-rose-400"></div>

              <div className="flex flex-col gap-3 items-center text-center flex-1">
                <div className="flex flex-row gap-2 items-center xl:mb-3">
                  <img
                    src={QualityIcon}
                    alt="Quality icon"
                    className="size-8"
                  />
                  <h3 className="text-lg xl:text-2xl font-semibold text-rose-800">
                    Quality
                  </h3>
                </div>
                <p className="text-sm xl:text-[18px] text-gray-700">
                  Every detail matters — your space deserves the best.
                </p>
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px h-24 bg-rose-400 mx-4"></div>
              <div className="md:hidden w-full h-px bg-rose-400"></div>

              <div className="flex flex-col gap-3 items-center text-center flex-1">
                <div className="flex flex-row gap-2 items-center xl:mb-3">
                  <img
                    src={RespectIcon}
                    alt="Respect icon"
                    className="size-8"
                  />
                  <h3 className="text-lg xl:text-2xl font-semibold text-rose-800">
                    Respect
                  </h3>
                </div>
                <p className="text-sm xl:text-[18px] text-gray-700">
                  We respect your time, privacy, and comfort.
                </p>
              </div>
            </div>
          </section>
        </ScrollAnimation>

        <ScrollAnimation animation="slideUp" duration={800} delay={100}>
          <section
            id="about-mission"
            className="flex flex-col justify-center px-3 md:px-5 lg:px-8 space-y-3"
          >
            <h2 className="text-xl xl:text-3xl text-rose-800">Our Mission</h2>

            <p>
              At Mexaclean, our mission is simple — to make your space shine and
              your life easier. We're passionate about creating calm, refreshing
              environments where families and businesses thrive. With each
              service, we bring honesty, consistency, and a little extra care —
              because cleaning is more than a task, it's our craft.
            </p>
          </section>
        </ScrollAnimation>

        <ScrollAnimation animation="scaleUp" duration={600} delay={200}>
          <section
            id="call-to-action"
            className="flex justify-center w-full mx-auto"
          >
            <Button className="bg-rose-700 p-5 text-[18px] md:text-lg md:w-1/2 w-2/3 hover:bg-rose-800 focus:bg-rose-800">
              <Link to="/contact">Get in touch!</Link>
            </Button>
          </section>
        </ScrollAnimation>
      </div>
    </div>
  );
};

export default About;
