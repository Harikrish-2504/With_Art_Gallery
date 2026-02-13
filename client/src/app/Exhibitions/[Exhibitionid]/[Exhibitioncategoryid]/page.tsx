"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

/* IMAGE */
import work1 from "../../../../../public/images/work1.png";

export default function Exhibitioncategoryid() {
  return (
    <>
      <Navbar />

      <section className="lg:py-20 py-10">
        <div className="custom_container">

          <div className="flex flex-col lg:flex-row items-center justify-center gap-16">

            {/* LEFT CONTENT */}
            <div className="text-left space-y-4">
              <h2 className="text-2xl font-medium text-black">
                Abijith E A
              </h2>

              <p className="text-sm text-black">
                Turn&nbsp;&nbsp;2025
              </p>

              <p className="text-sm text-black">
                Acrylic on paper, resin
              </p>

              <p className="text-sm text-black">
                (18 × 12.5) Inch
              </p>
            </div>

            {/* RIGHT IMAGE */}
            <div className=" flex justify-center">
              <div className="w-full h-full">
                <Image
                  src={work1}
                  alt="Artwork"
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}
