"use client"
import { useState, useEffect } from "react";
import heroimg from "../../../public/images/heroimg.png";
import workimg from "../../../public/images/work1.png";
import Exhibition from "../../../public/images/exhibition1.png";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";
const slides = [
  heroimg.src,
  workimg.src,
  Exhibition.src, // you can add more images here
];

export default function AdminHome() {
  const [current, setCurrent] = useState(0);

  const totalSlides = slides.length;

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? totalSlides - 1 : prev - 1
    );
  };

  // OPTIONAL: auto slide
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">

      {/* SLIDES */}
      {slides.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${index === current ? "opacity-100" : "opacity-0"
            }`}
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
      ))}

      {/* CONTENT */}
      <div className="relative z-10 h-full flex items-center justify-center text-center text-white px-4">
        <div>
          <h2 className="tracking-wider  lg:text-3xl font-normal  uppercase">
            CURRENT EXHIBITION
          </h2>

          <h1 className="font-montserrat text-4xl md:text-6xl font-semibold my-14">
            The Quiet Witness
          </h1>

          <p className="text-lg font-medium ">Solo Show By</p>
          <p className="text-3xl font-montserrat font-semibold mb-6 tracking-wide">
            Abijith E.A
          </p>

          <p className="text-lg font-medium font-montserrat">Until 20th Dec 2025</p>

          {/* DOTS */}
          <div className="flex justify-center gap-2 mt-6">
            {slides.map((_, i) => (
              <span
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full cursor-pointer ${i === current ? "bg-white" : "bg-white/50"
                  }`}
              ></span>
            ))}
          </div>
        </div>
      </div>

      {/* PREVIOUS ARROW */}
      <button
        onClick={prevSlide}
        className="absolute left-28 top-1/2 -translate-y-1/2 z-20 text-white text-4xl hover:scale-110 transition"
      >
        <MdArrowBackIos />
      </button>

      {/* NEXT ARROW */}
      <button
        onClick={nextSlide}
        className="absolute right-28 top-1/2 -translate-y-1/2 z-20 text-white text-4xl hover:scale-110 transition"
      >
        <MdArrowForwardIos />
      </button>
    </div>
  );
}
