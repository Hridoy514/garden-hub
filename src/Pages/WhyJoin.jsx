import { Fade } from "react-awesome-reveal";
import {
  FaSeedling,
  FaLeaf,
  FaUsers,
  FaCalendarAlt,
  FaHandsHelping,
} from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";

const cards = [
  {
    icon: <FaLeaf />,
    title: "Discover Organic Tips",
    description:
      "Get daily insights from active gardeners on composting, seed saving, and more.",
  },
  {
    icon: <FaCalendarAlt />,
    title: "Join Live Events",
    description:
      "Attend hands-on gardening workshops & community planting days.",
  },
  {
    icon: <FaUsers />,
    title: "Meet Plant Lovers",
    description:
      "Connect with nearby gardeners and grow together with shared passion.",
  },
  {
    icon: <FaHandsHelping />,
    title: "Share Garden Tips",
    description:
      "Publish your plant hacks, care routines, and unique techniques.",
  },
  {
    icon: "🌼",
    title: "Grow with Community",
    description:
      "Be part of a platform made by and for passionate plant people.",
  },
  {
    icon: "🌍",
    title: "Go Green, Live Clean",
    description:
      "Support a sustainable lifestyle and inspire others to care for the earth.",
  },
];

const WhyJoin = () => {
  return (
    <section className="max-w-7xl md:mx-auto mx-2  relative bg-gradient-to-br from-green-50 to-emerald-100 dark:from-[#1f2e1f] dark:to-gray-800 py-16 sm:py-20 px-4 sm:px-6 md:px-10 rounded-3xl shadow-inner mt-14 overflow-hidden transition-all duration-300">
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <Fade direction="down">
          <h2 className="text-3xl sm:text-4xl md:text-5xl fancy-font font-extrabold text-primary dark:text-green-100 mb-6 flex justify-center items-center gap-3">
            <FaSeedling className="text-success" />
            Why Join GardenHub?
          </h2>

          <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
            <Typewriter
              words={[
                "Whether you’re a seasoned gardener or just starting...",
                "GardenHub is your space to bloom 🌸",
                "Share your tips, join events, and grow together 🌿",
              ]}
              loop
              cursor
              cursorStyle="_"
              typeSpeed={50}
              deleteSpeed={30}
              delaySpeed={1600}
            />
          </p>
        </Fade>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 text-left">
          <Fade cascade damping={0.15}>
            {cards.map((card, index) => (
              <div
                key={index}
                className="bg-white/80 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border-l-4 border-green-400 p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
              >
                <h3 className="text-lg sm:text-xl font-semibold mb-2 flex items-center gap-3 text-green-800 dark:text-green-200">
                  <span className="text-success text-xl">{card.icon}</span>
                  {card.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                  {card.description}
                </p>
              </div>
            ))}
          </Fade>
        </div>
      </div>
    </section>
  );
};

export default WhyJoin;
