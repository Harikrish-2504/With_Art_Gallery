"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import logo from "../../public/images/logo.png";
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="w-full bg-white shadow-md relative z-50">
        <div className="custom_container">
                <div className="max-w-7xl mx-auto lg:px-0 py-3 px-6">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/">
                        <Image src={logo} alt="Logo" width={120} height={50} />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex space-x-10">
                        <Link href="/" className="font-normal lg:text-[14px] text-black">HOME</Link>
                        <Link href="/Legencyofgallery" className=" font-normal lg:text-[14px] text-black">LEGECY OF GALLERY</Link>
                        <Link href="/Exhibitions" className="font-normal lg:text-[14px] text-black">EXHIBITIONS</Link>
                        <Link href="/Artists" className="font-normal lg:text-[14px] text-black">ARTISTS</Link>
                        <Link href="/Visitus" className="font-normal lg:text-[14px] text-black">VISIT US</Link>
                        <Link href="/Contactus" className="font-normal lg:text-[14px] text-black">CONTACT US</Link>
                    </div>

                    {/* Desktop CTA */}


                    {/* Mobile Menu Button */}
                    <button onClick={() => setIsOpen(true)} className="lg:hidden">
                        <Menu className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </div>

            {/* Mobile Sidebar */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-[#000000c7] bg-opacity-60 flex justify-end z-40"
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        className="w-60 h-full bg-white p-6 flex flex-col shadow-lg"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button onClick={() => setIsOpen(false)} className="self-end mb-6">
                            <X className="h-6 w-6 text-gray-700" />
                        </button>

                        <nav className="flex flex-col space-y-6">
                            <Link href="/" onClick={() => setIsOpen(false)} className="nav-btn">
                                HOME
                            </Link>
                            <Link href="/Legencyofgallery" onClick={() => setIsOpen(false)} className="nav-btn">
                                LEGECY OF GALLERY
                            </Link>
                            <Link href="/Exhibitions" onClick={() => setIsOpen(false)} className="nav-btn">
                                EXHIBITIONS
                            </Link>
                            <Link href="/Artists" onClick={() => setIsOpen(false)} className="nav-btn">
                                ARTISTS
                            </Link>
                            <Link href="/Visitus" onClick={() => setIsOpen(false)} className="nav-btn">
                                VISIT US
                            </Link>
                            <Link href="/contactus" onClick={() => setIsOpen(false)} className="nav-btn">
                                CONTACT US
                            </Link>

                        </nav>
                    </div>
                </div>
            )}
        </nav>
    );
}
