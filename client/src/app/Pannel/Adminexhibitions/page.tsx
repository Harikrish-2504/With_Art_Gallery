"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { MoreVertical, X } from "lucide-react";
import work1 from "../../../../public/images/work1.png";
import exhibition from "../../../../public/images/exhibition1.png";

/* ================= DATA ================= */

const shows = [
  {
    id: 1,
    title: "The Quiet Witness",
    artist: "Abijith E A",
    date: "Nov 10 to Dec 20 2025",
    image: exhibition,
  },
  {
    id: 2,
    title: "The Quiet Witness",
    artist: "Abijith E A",
    date: "Nov 10 to Dec 20 2025",
    image: work1,
  },
  {
    id: 3,
    title: "The Quiet Witness",
    artist: "Abijith E A",
    date: "Nov 10 to Dec 20 2025",
    image: work1,
  },
  {
    id: 4,
    title: "The Quiet Witness",
    artist: "Abijith E A",
    date: "Nov 10 to Dec 20 2025",
    image: exhibition,
  },
];

type Show = {
  id: number;
  title: string;
  artist: string;
  date: string;
  image: any;
};

/* ================= PAGE ================= */

export default function Adminexhibitions() {
  const [openId, setOpenId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentShows = shows.slice(0, 3);
  const previousShows = shows.slice(3);

  return (
    <>
      <div className="admin-scroll min-h-screen bg-[#f4f4f4] overflow-y-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

          {/* HEADER */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <h1 className="text-lg lg:text-xl font-semibold">CURRENT SHOW</h1>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-gray-700 text-white px-4 py-2 rounded-md text-sm"
            >
              ADD NEW SHOW
            </button>
          </div>

          {/* CURRENT SHOW */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {currentShows.map((show) => (
              <ShowCard
                key={show.id}
                show={show}
                openId={openId}
                setOpenId={setOpenId}
              />
            ))}
          </div>

          {/* PREVIOUS */}
          <h2 className="text-lg lg:text-xl font-semibold mt-16 mb-6">
            PREVIOUS SHOWS
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {previousShows.map((show) => (
              <ShowCard
                key={show.id}
                show={show}
                openId={openId}
                setOpenId={setOpenId}
              />
            ))}
          </div>
        </div>
      </div>

      {isModalOpen && <AddShowModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
}

/* ================= SHOW CARD ================= */

function ShowCard({
  show,
  openId,
  setOpenId,
}: {
  show: Show;
  openId: number | null;
  setOpenId: (id: number | null) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isOpen = openId === show.id;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (isOpen && cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setOpenId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, setOpenId]);

  return (
    <div ref={cardRef} className="relative">
      <div className="relative aspect-square w-full bg-gray-200">
        <Image src={show.image} alt={show.title} fill className="object-cover" />

        <button
          onClick={() => setOpenId(isOpen ? null : show.id)}
          className="absolute top-2 right-2 bg-white rounded-full p-1 shadow"
        >
          {isOpen ? <X size={16} /> : <MoreVertical size={16} />}
        </button>

        {isOpen && (
          <div className="absolute top-10 right-2 w-24 bg-white border rounded shadow text-sm">
            <button className="block w-full px-3 py-2 hover:bg-gray-100">
              Edit
            </button>
            <button className="block w-full px-3 py-2 text-red-600 hover:bg-gray-100">
              Delete
            </button>
          </div>
        )}
      </div>

      <div className="mt-4">
        <h3 className="font-semibold text-sm sm:text-base">{show.title}</h3>
        <p className="text-xs sm:text-sm font-medium mt-1">
          Solo show by {show.artist}
        </p>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">{show.date}</p>
      </div>
    </div>
  );
}

/* ================= ADD SHOW MODAL ================= */

function AddShowModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl w-[90%] max-w-md p-6 relative max-h-[90vh] overflow-y-auto">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500"
        >
          <X size={18} />
        </button>

        <div className="space-y-5">
          <input placeholder="Title of the Show" className="w-full bg-gray-200 h-10 rounded-lg px-3" />
          <input placeholder="Details" className="w-full bg-gray-200 h-10 rounded-lg px-3" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DateGroup label="Start date" />
            <DateGroup label="End date" />
          </div>

          <div className="flex gap-4 items-center">
            <div className="w-14 h-14 bg-gray-200 flex items-center justify-center rounded-lg text-xl">
              +
            </div>
            <div className="w-14 h-14 bg-gray-200 rounded-lg" />
          </div>

          <div className="flex justify-center pt-4">
            <button className="bg-[#4A4646] text-white px-10 py-2 rounded-full text-sm">
              SUBMIT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DateGroup({ label }: { label: string }) {
  return (
    <div>
      <label className="text-sm text-gray-500">{label}</label>
      <div className="flex gap-2 mt-1">
        <input className="w-12 h-10 bg-gray-200 rounded-lg" />
        <input className="w-12 h-10 bg-gray-200 rounded-lg" />
        <input className="flex-1 h-10 bg-gray-200 rounded-lg" />
      </div>
    </div>
  );
}
