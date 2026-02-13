"use client";

import { useState } from "react";
import Image from "next/image";

import artist1 from "../../../../public/images/Abijith.png";

export default function Adminartist() {
  const [showAddArtist, setShowAddArtist] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  return (
    <div className="h-screen bg-[#f4f4f4] px-6 py-8 overflow-y-auto">
      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-sm font-semibold tracking-wide">
            ARTISTS
          </h1>

          <button
            onClick={() => setShowAddArtist(true)}
            className="bg-[#4A4646] text-white px-4 py-2 rounded-md text-xs"
          >
            Add Artists
          </button>
        </div>

        {/* ================= ARTISTS GRID ================= */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10">
          <div className="flex flex-col items-start">
            <div className="relative w-32 h-40 rounded-md overflow-hidden bg-gray-200">
              <Image
                src={artist1}
                alt="Abijith E A"
                fill
                className="object-cover"
              />
            </div>

            <p className="mt-3 text-xs font-semibold tracking-wide">
              ABIJITH E A
            </p>
          </div>
        </div>
      </div>

      {/* ================= ADD ARTIST MODAL ================= */}
      {showAddArtist && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* BACKDROP */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowAddArtist(false)}
          />

          {/* MODAL */}
          <div className="relative bg-white lg:w-full w-[85%] max-w-md rounded-xl p-6 z-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">
                Add Artist
              </h2>
              <button
                onClick={() => setShowAddArtist(false)}
                className="text-gray-400 text-xl"
              >
                ✕
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="text-xs text-gray-400">
                  Artist Name
                </label>
                <input
                  type="text"
                  className="w-full mt-1 bg-gray-200 rounded-lg px-4 py-2 outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-gray-400">
                  Artist Bio
                </label>
                <textarea
                  rows={4}
                  className="w-full mt-1 bg-gray-200 rounded-lg px-4 py-2 outline-none resize-none"
                />
              </div>

              {/* IMAGE UPLOAD */}
              <div>
                <label className="text-xs text-gray-400 mb-2 block">
                  Artist Image
                </label>

                <div className="flex gap-3">
                  <label className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer text-xl">
                    +
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0];
                        if (!file) return;

                        setImagePreview(URL.createObjectURL(file));
                      }}
                    />
                  </label>

                  {imagePreview && (
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                      <Image
                        src={imagePreview}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#4A4646] text-white py-2 rounded-full mt-6"
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
