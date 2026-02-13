"use client"
import Image from "next/image";
import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import logo from "../../../public/images/aboutlogo.png";
export default function Legencyofgallery() {
    return (
        <>
            <Navbar />
            <section className="lg:py-20 pt-10">
                <div className="custom_container">
                    <h1 className="font-semibold font-monstret lg:text-3xl text-2xl mb-4 lg:mb-8 text-black">
                        About Us
                    </h1>

                    <div className="flex lg:flex-row flex-col justify-between items-center gap-y-10">
                        <div>
                            <p className="font-normal lg:text-lg text-sm text-black leading-6 lg:leading-10 max-w-4xl">
                                simply dummy text of the printing and typesetting industry.
                                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                                when an unknown printer took a galley of type and scrambled it to make a
                                type specimen book. It has survived not only five centuries, but also the leap into
                                electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s
                                with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum

                            </p>
                        </div>
                        <div>
                            <Image
                                src={logo}
                                alt="logo"
                                width={500}
                                height={520}
                                className="object-cover "
                            />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}