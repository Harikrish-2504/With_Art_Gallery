"use client";

import { useState } from "react";
import Image from "next/image";

import artistImg from "../../../../../public/images/Abijith.png";

export default function Adminartistid() {
  const [activeTab, setActiveTab] = useState("Biography");

  return (
    <div className="h-screen bg-[#f4f4f4] px-8 py-8 overflow-y-auto">
      <div className="max-w-7xl mx-auto">

        {/* ================= TOP ACTION ================= */}
        <div className="flex justify-end mb-10">
          <button className="bg-[#4A4646] text-white px-4 py-2 rounded-md text-xs">
            Add Artists
          </button>
        </div>

        {/* ================= TAB SWITCH ================= */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-[#4A4646] rounded-full p-1">
            {["Biography", "Exhibition"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-1.5 text-xs rounded-full transition
                  ${
                    activeTab === tab
                      ? "bg-white text-black"
                      : "text-white"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-sm font-semibold tracking-wide mb-4">
              ARTISTS
            </h2>

            {activeTab === "Biography" && (
              <p className="text-sm text-gray-600 leading-relaxed space-y-4">
                <span className="block">
                  Abijith E A (b. 1997) is a multidisciplinary artist based in
                  Kochi, Kerala. His practice spans various mediums, including
                  sculpture, painting, and kinetic art.
                </span>

                <span className="block mt-4">
                  Abijith earned his Master of Fine Arts (MFA) from RLV College
                  of Fine Arts. His work is deeply rooted in examining the
                  complexities of the human condition, exploring themes across
                  physical, psychological, and socio-political spectrums.
                </span>

                <span className="block mt-4">
                  His notable career highlights include participating in the
                  prestigious 2019 Kochi-Muziris Biennale, Students’ Section,
                  and receiving recognition from the Kerala Lalithakala
                  Akademi. His art has been featured in several exhibitions
                  across the region.
                </span>
              </p>
            )}

            {activeTab === "Exhibition" && (
              <div className="text-sm text-gray-400">
                No exhibitions added yet.
              </div>
            )}
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex flex-col items-center">
            <div className="relative w-72 h-80 rounded-md overflow-hidden">
              <Image
                src={artistImg}
                alt="Abijith E A"
                fill
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-sm font-semibold tracking-wide">
              ABIJITH E A
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
