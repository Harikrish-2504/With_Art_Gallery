"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Footer from "@/components/Footer";

/* IMAGES */
import exhibition1 from "../../../../public/images/exhibition1.png";
import exhibition2 from "../../../../public/images/exhibitions2.jpg";
import exhibition3 from "../../../../public/images/exhibitions3.png";

/* TABS */
const tabs = ["Works", "Overview", "Installation"];

/* TAB CONTENT DATA */
const tabData: Record<
  string,
  {
    images?: { src: any; title: string; year: string }[];
    text?: string[];
  }
> = {
  Works: {
    images: [
      { src: exhibition1, title: "Abijith E A, Dimensions", year: "2023" },
      { src: exhibition2, title: "Abijith E A, Dimensions", year: "2023" },
      { src: exhibition3, title: "Abijith E A, Dimensions", year: "2023" },
      { src: exhibition1, title: "Abijith E A, Dimensions", year: "2023" },
      { src: exhibition2, title: "Abijith E A, Dimensions", year: "2023" },
      { src: exhibition3, title: "Abijith E A, Dimensions", year: "2023" },
    ],
  },

  Overview: {
    text: [
      "The artistic journey of Abijith E A begins and ends with an act of seeing, a deliberate observation that unfolds through both micro and macro lenses. Rooted in intimate encounters with his immediate surroundings, his art transforms these personal reflections into mirrors of broader social and existential realities.",

      "At the core of his practice is the symbolic human form, used as a dynamic vessel to navigate the many conditions we pass through, reflecting on the profound truth that nothing is permanent.",

      "Abijith’s figures are intentionally unconventional and defy traditional aesthetics, embracing a raw and expressive form that embodies perplexity, tension, and vulnerability. This visual departure is a direct reflection of his personal history, redefining beauty through honesty and lived experience.",

      "Working across painting, sculpture, and kinetic art, Abijith reflects on how our mental, physical, and emotional conditions are forever in motion, shaped by inner drives and outer forces.",

      "The recurring motif of the eye invites a dialogue between viewer and subject, questioning the body as a container of identity and a metaphor for universal experience. Through this body of work, the artist urges us toward a deeper, more empathetic understanding of both the world and the self."
    ],
    images: [
      { src: exhibition1, title: "Overview Image", year: "2025" },
    ],
  },

  Installation: {
    images: [
      { src: exhibition2, title: "Installation View", year: "2025" },
      { src: exhibition3, title: "Installation View", year: "2025" },
    ],
  },
};

export default function Exhibitionid() {
  const [activeTab, setActiveTab] = useState("Works");

  return (
    <>
      <Navbar />

      <section className="lg:py-20 py-10">
        <div className="custom_container">

          {/* HEADER */}
          <div className="mt-4">
            <h3 className="font-bold text-black font-montserrat text-2xl">
              The Quiet Witness
            </h3>

            <div className="flex gap-5 items-center mt-2">
              <p className="text-[14px] font-semibold text-black">
                Solo show by Abijith E.A
              </p>
              <p className="text-sm font-medium text-[#646262]">
                Nov 10 to Dec 20 2025
              </p>
            </div>
          </div>

          {/* TABS */}
          <div className="lg:mt-16 mt-8 flex lg:gap-8 gap-4 ">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 lg:text-[18px] text-sm font-medium transition tracking-wide ${
                  activeTab === tab
                    ? "text-black border-b-2 border-black"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* CONTENT */}
          <div className="lg:mt-18 mt-9">

            {/* WORKS & INSTALLATION */}
            {tabData[activeTab].images && activeTab !== "Overview" && (
              <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10">
                {tabData[activeTab].images!.map((item, index) => (
                  <div key={index}>
                    <Image
                      src={item.src}
                      alt={item.title}
                      className="w-full h-auto object-cover"
                    />
                    <p className="text-sm mt-2 text-black">{item.title}</p>
                    <p className="text-xs text-gray-500">{item.year}</p>
                  </div>
                ))}
              </div>
            )}

            {/* OVERVIEW */}
            {activeTab === "Overview" && (
              <div className="flex flex-col lg:flex-row gap-10 items-start">

                {/* TEXT */}
                <div className="lg:w-1/2 space-y-6 text-sm lg:text-[15px] text-black leading-6 text-justify">
                  {tabData.Overview.text!.map((para, index) => (
                    <p key={index}>{para}</p>
                  ))}
                </div>

                {/* IMAGE */}
                <div className="lg:w-1/2">
                  <Image
                    src={tabData.Overview.images![0].src}
                    alt="Overview Image"
                    className="w-full h-auto object-cover"
                  />
                </div>

              </div>
            )}

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
