"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";

import hero1 from "../../public/images/heroimg.png";
import hero2 from "../../public/images/exhibition1.png"

const images = [hero1, hero2];

export default function Hero() {
    const [current, setCurrent] = useState(0);

    // Auto slide
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };

    return (
        <>
            <section className="relative w-full h-[90vh] overflow-hidden">
                {/* Background Image */}
                <Image
                    src={images[current]}
                    alt="Exhibition Banner"
                    fill
                    priority
                    className="object-cover "
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/30" />

                {/* Content (Same for all images) */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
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

                    {/* Dots */}
                    <div className="flex gap-2 mt-8">
                        {images.map((_, index) => (
                            <span
                                key={index}
                                className={`w-2.5 h-2.5 rounded-full ${current === index ? "bg-white" : "bg-white/40"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Previous Button */}
                <button
                    onClick={prevSlide}
                    className="absolute left-1/8 top-1/2 -translate-y-1/2 text-white text-5xl hover:scale-110 transition"
                >
                    <MdArrowBackIos />
                </button>

                {/* Next Button */}
                <button
                    onClick={nextSlide}
                    className="absolute right-1/8 top-1/2 -translate-y-1/2 text-white text-5xl hover:scale-110 transition"
                >
                    <MdArrowForwardIos />
                </button>
            </section>
            <section className="max-w-7xl mx-auto px-6 lg:py-18 py-9">
                <div className="custom_container">
                    <h2 className="lg:text-2xl font-montserrat font-bold text-[#4C4949] tracking-wide uppercase mb-8">
                        Ongoing Exhibition
                    </h2>

                    <div className="w-3xs">
                        {/* Image */}
                        <div className="w-full h-60 bg-gray-100">
                            <Image
                                src={hero2}
                                alt="The Quiet Witness"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Content */}
                        <div className="mt-4">
                            <h3 className="font-bold text-black font-montserrat text-2xl">
                                The Quiet Witness
                            </h3>

                            <p className="text-[12px] lg:text-[14px] font-semibold  mt-1 text-black">
                                Solo show by Abijith E.A
                            </p>

                            <p className="text-sm lg:text-[13px] font-medium text-[#646262] mt-1">
                                Nov 10 to Dec 20 2025
                            </p>
                        </div>
                    </div>
                </div>

            </section>

        </>
    );
}
