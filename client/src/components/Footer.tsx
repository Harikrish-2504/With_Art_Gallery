"use client";

import Image from "next/image";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import logo from "../../public/images/logo.png";

export default function Footer() {
    return (
        <footer className="mt-20">
            <div className="custom_container">
                <div className="w-full border-t border-black ">
                    <div className="max-w-7xl mx-auto px-6 pb-5 pt-7 lg:pt-14 lg:pb-8">
                        {/* Top Section */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-sm text-gray-700">

                            {/* Logo */}
                            <div>
                                <Image src={logo} alt="Witharte Gallery" width={160} />
                            </div>

                            {/* Address */}
                            <div className="leading-6">
                                <p className="font-medium lg:text-[16px] text-[12px] mb-3">WITHARTE Gallery</p>
                                <p className="font-normal lg:text-[15px] text-sm">Jew Town, Mattancherry,</p>
                                <p className="font-normal lg:text-[15px] text-sm">Kochi,</p>
                                <p className="font-normal lg:text-[15px] text-sm">Kerala 682002</p>
                            </div>

                            {/* Contact */}
                            <div className="leading-6">
                                <p className="font-medium lg:text-[15px] text-sm mb-3">+91 9633249362</p>
                                <p className="font-medium lg:text-[15px] text-sm"> info@withartegallery.com</p>
                            </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="mt-12 w-full flex items-center justify-between text-xs lg:text-[16px] text-black ">

                            {/* Empty spacer (left) */}
                            <div className="lg:flex-1" />

                            {/* Center copyright */}
                            <p className="lg:flex-1 text-center">
                                © 2025 WITHARTE GALLERY
                            </p>

                            {/* Right social icons */}
                            <div className="flex-1 flex justify-end gap-4 text-lg lg:text-2xl">
                                <FaInstagram className="cursor-pointer hover:text-black" />
                                <FaWhatsapp className="cursor-pointer hover:text-black" />
                            </div>

                        </div>

                    </div>
                </div>
            </div>

        </footer>
    );
}
