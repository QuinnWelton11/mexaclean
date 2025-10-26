import ScrollAnimation from "@/components/ScrollAnimation";
import SEO from "@/components/SEO";

const Credits: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Credits & Attributions - Mexaclean",
    description:
      "Credits and attributions for icons, images, and resources used on the Mexaclean website.",
    url: "https://mexaclean.com/credits",
  };

  const iconCredits = [
    {
      category: "Service Icons",
      items: [
        {
          name: "Tick/Checkmark Icons",
          attribution: "Tick icons created by Roundicons - Flaticon",
          url: "https://www.flaticon.com/free-icons/tick",
        },
        {
          name: "Bathroom/WC Icons",
          attribution: "Wc icons created by Freepik - Flaticon",
          url: "https://www.flaticon.com/free-icons/wc",
        },
        {
          name: "Kitchen Icons",
          attribution: "Kitchen icons created by Freepik - Flaticon",
          url: "https://www.flaticon.com/free-icons/kitchen",
        },
        {
          name: "Home Icons",
          attribution: "Home icons created by Freepik - Flaticon",
          url: "https://www.flaticon.com/free-icons/home",
        },
        {
          name: "Bedroom Icons",
          attribution: "Bedroom icons created by max.icons - Flaticon",
          url: "https://www.flaticon.com/free-icons/bedroom",
        },
      ],
    },
    {
      category: "Social Media Icons",
      items: [
        {
          name: "WhatsApp Icons",
          attribution: "Whatsapp icons created by Ruslan Babkin - Flaticon",
          url: "https://www.flaticon.com/free-icons/whatsapp",
        },
        {
          name: "Instagram Logo Icons",
          attribution:
            "Instagram logo icons created by Pixel perfect - Flaticon",
          url: "https://www.flaticon.com/free-icons/instagram-logo",
        },
        {
          name: "Email/Mail Icons",
          attribution: "Mail icons created by Freepik - Flaticon",
          url: "https://www.flaticon.com/free-icons/mail",
        },
      ],
    },
    {
      category: "Value Icons",
      items: [
        {
          name: "Care/Charity Icons",
          attribution: "Charity icons created by Freepik - Flaticon",
          url: "https://www.flaticon.com/free-icons/charity",
        },
        {
          name: "Trust Icons",
          attribution: "Trust icons created by surang - Flaticon",
          url: "https://www.flaticon.com/free-icons/trust",
        },
        {
          name: "Quality Icons",
          attribution: "Quality icons created by Freepik - Flaticon",
          url: "https://www.flaticon.com/free-icons/quality",
        },
      ],
    },
    {
      category: "Website Devloped By",
      items: [
        {
          name: "Quinn Welton",
          attribution: "This website was designed and developed by QW.",
          url: "https://quinnwelton.com",
        },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Credits & Attributions - Mexaclean | Icons & Resources"
        description="Credits and attributions for icons, images, and resources used on the Mexaclean professional cleaning services website in Vancouver, BC."
        keywords="credits, attributions, icons, Flaticon, Freepik, Mexaclean acknowledgments"
        canonical="https://mexaclean.com/credits"
        structuredData={structuredData}
      />
      <div className="-mt-10 lg:-mt-9">
        <div className="bg-rose-400 text-lg md:text-xl lg:text-2xl text-center text-white font-semibold py-12 md:py-16">
          <h1>Credits & Attributions</h1>
          <p className="text-base md:text-lg mt-4 font-normal">
            Acknowledging the talented creators behind our icons and resources
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-16 lg:space-y-20 py-12">
          <ScrollAnimation
            animation="fadeIn"
            duration={800}
            bidirectional={true}
            triggerOnce={false}
          >
            <section className="space-y-4 lg:space-y-6">
              <h2 className="text-2xl lg:text-3xl xl:text-4xl text-rose-800 font-semibold text-center">
                Thank You to These Amazing Creators
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 text-center leading-relaxed">
                Our website is enhanced by the beautiful work of talented icon
                designers and creators. We're grateful for their contributions
                to the design community.
              </p>
            </section>
          </ScrollAnimation>

          {iconCredits.map((category, categoryIndex) => (
            <ScrollAnimation
              key={category.category}
              animation="slideUp"
              duration={600}
              delay={categoryIndex * 100}
              bidirectional={true}
              triggerOnce={false}
            >
              <section className="space-y-6">
                <h3 className="text-xl lg:text-2xl xl:text-3xl text-rose-700 font-semibold">
                  {category.category}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <ScrollAnimation
                      key={item.name}
                      animation="scaleIn"
                      duration={500}
                      delay={categoryIndex * 100 + itemIndex * 50}
                      bidirectional={true}
                      triggerOnce={false}
                    >
                      <div className="bg-rose-50 rounded-lg p-6 hover:bg-rose-100 transition-colors duration-200">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">
                          {item.name}
                        </h4>
                        <p className="text-gray-700 mb-4">{item.attribution}</p>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-rose-600 hover:text-rose-700 font-medium transition-colors duration-200"
                        >
                          {category.category === "Website Devloped By"
                            ? "Visit Portfolio"
                            : "Visit Flaticon Page"}
                          <svg
                            className="w-4 h-4 ml-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      </div>
                    </ScrollAnimation>
                  ))}
                </div>
              </section>
            </ScrollAnimation>
          ))}

          <ScrollAnimation
            animation="fadeIn"
            duration={800}
            delay={400}
            bidirectional={true}
            triggerOnce={false}
          >
            <section className="bg-rose-300/30 rounded-lg p-8 text-center space-y-4">
              <h3 className="text-xl lg:text-2xl text-rose-800 font-semibold">
                Additional Acknowledgments
              </h3>
              <div className="space-y-4 text-gray-700 text-base sm:text-lg leading-relaxed">
                <p>
                  <strong>Flaticon:</strong> Thank you to the entire Flaticon
                  community for providing high-quality, accessible icons that
                  help make the web more beautiful and functional.
                </p>
                <p>
                  <strong>Design Philosophy:</strong> All icons have been
                  carefully selected to align with our brand values of
                  cleanliness, professionalism, and care.
                </p>
                <p>
                  <strong>Usage:</strong> All icons are used in accordance with
                  Flaticon's licensing terms and are properly attributed as
                  required.
                </p>
              </div>
            </section>
          </ScrollAnimation>

          <ScrollAnimation
            animation="slideUp"
            duration={600}
            delay={200}
            bidirectional={true}
            triggerOnce={false}
          >
            <section className="text-center space-y-4">
              <h3 className="text-lg lg:text-xl text-gray-900 font-semibold">
                Supporting Creative Communities
              </h3>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
                We believe in supporting the creative community and properly
                crediting the talented individuals whose work enhances our
                digital presence. If you're a designer or creator, thank you for
                sharing your talents with the world.
              </p>
            </section>
          </ScrollAnimation>
        </div>
      </div>
    </>
  );
};

export default Credits;
