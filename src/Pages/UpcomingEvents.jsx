import { Fade } from "react-awesome-reveal";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";

const events = [
  {
    title: "Organic Gardening Workshop",
    date: "June 15, 2025",
    location: "Green Earth Center, Dhaka",
    description:
      "Learn composting, natural pest control, and grow your own vegetables organically.",
    color: "bg-green-100 dark:bg-green-900",
  },
  {
    title: "Hydroponics 101",
    date: "July 10, 2025",
    location: "Botanical Hall, Chattogram",
    description:
      "A modern method to grow plants in small urban spaces without soil.",
    color: "bg-lime-100 dark:bg-lime-900",
  },
  {
    title: "Balcony Garden Makeover",
    date: "August 8, 2025",
    location: "Sunshine Complex, Sylhet",
    description:
      "Tips to transform your balcony into a blooming paradise using vertical garden tricks.",
    color: "bg-emerald-100 dark:bg-emerald-900",
  },
];

const UpcomingEvents = () => {
  return (
    <section className="text-center py-14 px-4 sm:px-6 lg:px-10 bg-base-100 text-base-content transition-all duration-300">
      <Fade direction="up">
        <h2 className="text-3xl sm:text-4xl fancy-font font-bold mb-4 text-primary flex justify-center items-center gap-2">
          <FaCalendarAlt className="text-success" />
          <Typewriter
            words={["Upcoming Garden Events 🌼"]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={60}
            delaySpeed={1800}
          />
        </h2>

        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 text-sm sm:text-base">
          Explore our exciting hands-on workshops and gardening meetups across
          Bangladesh.
        </p>
      </Fade>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {events.map((event, index) => (
          <Fade key={index} direction="left" delay={index * 100}>
            <div
              className={`rounded-xl ${event.color} border border-green-200 dark:border-green-800 p-6 shadow-md hover:shadow-xl transition duration-300 text-left flex flex-col justify-between h-full`}
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-bold fancy-font text-green-900 dark:text-green-100 mb-2">
                  {event.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 mb-1">
                  <FaCalendarAlt className="text-success" />
                  {event.date}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 mb-3">
                  <FaMapMarkerAlt className="text-success" />
                  {event.location}
                </div>
                <p className="text-sm text-gray-800 dark:text-gray-200">
                  {event.description}
                </p>
              </div>
              <button className="mt-6 btn btn-sm btn-outline btn-success rounded-full self-start">
                Reserve Spot
              </button>
            </div>
          </Fade>
        ))}
      </div>
    </section>
  );
};

export default UpcomingEvents;
