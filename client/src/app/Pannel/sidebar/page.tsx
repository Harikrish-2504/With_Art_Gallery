"use client";

import Link from "next/link";
import { FiX } from "react-icons/fi";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* BACKDROP (MOBILE ONLY) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed lg:static z-50 top-0 left-0 h-full w-72 bg-black
          flex flex-col justify-between py-10 px-4
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* CLOSE (MOBILE) */}
        <button
          onClick={onClose}
          className="lg:hidden absolute top-4 right-4 text-white text-2xl"
        >
          <FiX />
        </button>

        {/* NAV */}
        <div className="flex flex-col gap-5 items-center mt-10 lg:mt-0">
          <Link href="/Pannel" onClick={onClose} className="bg-white w-48 text-center py-2 rounded-md">
            HOME
          </Link>

          <Link href="/Pannel/Adminexhibitions" onClick={onClose} className="bg-white w-48 text-center py-2 rounded-md">
            EXHIBITION
          </Link>

          <Link href="/Pannel/Adminartist" onClick={onClose} className="bg-white w-48 text-center py-2 rounded-md">
            ARTIST
          </Link>
        </div>

        <button className="bg-white text-black py-2 rounded-md text-sm">
          LOG OUT
        </button>
      </aside>
    </>
  );
}
