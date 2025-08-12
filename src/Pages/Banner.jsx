import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { Fade, Slide } from "react-awesome-reveal";
import { FaArrowRight } from "react-icons/fa";

const slides = [
  {
    img: "https://i.ibb.co/xKmkGnfb/Adobe-Stock-329126116-Preview.jpg",
    title: "Grow Your Garden with Passion 🌿",
    desc: "Join events, discover new tips, and become a plant hero.",
  },
  {
    img: "https://i.ibb.co/1tbxW2z6/Adobe-Stock-137617032-Preview.jpg",
    title: "Hydroponics, Composting & More",
    desc: "Learn trending methods from experts across the world.",
  },
  {
    img: "https://i.ibb.co/pBd3dQtC/Adobe-Stock-570464993-Preview.jpg",
    title: "Balcony to Jungle — Your Journey Starts Here",
    desc: "No space? No problem. Build a vertical garden with us.",
  },
];

const Banner = () => {
  return (
    <section className="relative md:px-0 px-2 max-w-7xl mx-auto mt-10 h-[45vh] md:h-[85vh]">
      <Swiper
        navigation={true}
        autoplay={{ delay: 5000 }}
        loop={true}
        effect="fade"
        modules={[Navigation, Autoplay, EffectFade]}
        className="w-full h-full rounded-2xl overflow-hidden shadow-2xl"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className="relative w-full h-full">
              {/* Background Image */}
              <img
                src={slide.img}
                alt={`Slide ${idx}`}
                className="absolute inset-0 w-full h-full object-cover scale-105 brightness-[.6] transition-all duration-1000"
              />

              {/* Gradient Overlay + Text */}
              <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 sm:px-10 md:px-24 bg-gradient-to-r from-black/70 to-transparent">
                <Fade direction="down">
                  <h2 className="text-white fancy-font text-2xl sm:text-3xl md:text-5xl font-extrabold max-w-3xl leading-tight drop-shadow-md">
                    {slide.title}
                  </h2>
                </Fade>

                <Slide direction="up">
                  <p className="text-white fancy-font mt-4 max-w-xl text-sm sm:text-base md:text-lg font-light drop-shadow-sm">
                    {slide.desc}
                  </p>
                  <button className="mt-6 inline-flex items-center gap-2 btn btn-success text-white px-5 py-2 font-semibold shadow-lg hover:scale-105 transition-all duration-200 rounded-full">
                    Discover More <FaArrowRight />
                  </button>
                </Slide>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Banner;
