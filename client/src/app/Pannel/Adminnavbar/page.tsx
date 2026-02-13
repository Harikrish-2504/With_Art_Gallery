"use client";

import Image from "next/image";
import { FiMenu } from "react-icons/fi";
import { usePathname } from "next/navigation";

import logo from "../../../../public/images/logo.png";

interface AdminnavbarProps {
  onMenuClick: () => void;
}

export default function Adminnavbar({ onMenuClick }: AdminnavbarProps) {
  const pathname = usePathname();
  const showUpdateBanner = pathname === "/Pannel";

  return (
    <header className="border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-6">
        <Image src={logo} alt="logo" width={150} />

        {/* DESKTOP */}
        {showUpdateBanner && (
          <button className="hidden lg:block bg-[#4A4646] text-white px-6 py-3 rounded-md text-sm">
            Update Banner
          </button>
        )}

        {/* MOBILE */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-2xl"
          aria-label="Open sidebar"
        >
          <FiMenu />
        </button>
      </div>
    </header>
  );
}
