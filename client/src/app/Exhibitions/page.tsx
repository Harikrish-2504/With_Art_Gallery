"use client"
import Image from "next/image"
import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import exhibition1 from "../../../public/images/exhibition1.png";
import exhibition3 from "../../../public/images/exhibitions3.png";
import exhibition2 from "../../../public/images/exhibitions2.jpg"
export default function Exhibitions() {
    return (
        <>
            <Navbar />

            <section className="lg:py-20 py-10">
                <div className="custom_container">
                    <div>
                        <h1 className="font-semibold font-monstret lg:text-2xl text-xl mb-4 lg:mb-8 text-black">
                            CURRENT SHOW
                        </h1>
                        <div>
                            <Image
                                src={exhibition1}
                                alt="exhibition1"
                                width={300}
                                height={420}
                                className="object-cover "
                            />
                            <div className="mt-4">
                                <h3 className="font-bold text-black font-montserrat text-2xl">
                                    The Quiet Witness
                                </h3>

                                <p className="text-[12px] lg:text-[14px] font-semibold  mt-1 text-black">
                                    Solo show by Abijith E.A
                                </p>

                                {/* <p className="text-sm lg:text-[13px] font-medium text-[#646262] mt-1">
                                    Nov 10 to Dec 20 2025
                                </p> */}
                            </div>
                        </div>

                    </div>

                    <div className="mt-12 lg:mt-24">
                        <h1 className="font-semibold font-monstret lg:text-2xl text-xl lg:mb-7 mb-5  text-black">
                            PREVIOUS SHOW
                        </h1>
                        <div className="grid lg:grid-cols-3 grid-cols-1 gap-6">
                            <div>
                                <Image
                                    src={exhibition1}
                                    alt="exhibition1"
                                  width={300}
                                    height={420}
                                    className="object-cover w-full h-full"
                                />
                                <div className="mt-4">
                                    <h3 className="font-bold text-black font-montserrat text-2xl">
                                        The Quiet Witness
                                    </h3>

                                    <p className="text-[12px] lg:text-[14px] font-semibold  mt-1 text-black">
                                        Solo show by Abijith E.A
                                    </p>

                                    <p className="text-sm lg:text-[13px] font-medium text-[#646262] mt-1">
                                        Nov 10 to Dec 20 2025
                                    </p>
                                </div>
                            </div>
                               <div>
                                <Image
                                    src={exhibition2}
                                    alt="exhibition1"
                                    width={300}
                                    height={420}
                                    className="object-cover w-full h-full"
                                />
                                <div className="mt-4">
                                    <h3 className="font-bold text-black font-montserrat text-2xl">
                                        The Quiet Witness
                                    </h3>

                                    <p className="text-[12px] lg:text-[14px] font-semibold  mt-1 text-black">
                                        Solo show by Abijith E.A
                                    </p>

                                    <p className="text-sm lg:text-[13px] font-medium text-[#646262] mt-1">
                                        Nov 10 to Dec 20 2025
                                    </p>
                                </div>
                            </div>
                               <div>
                                <Image
                                    src={exhibition3}
                                    alt="exhibition1"
                                    width={300}
                                    height={420}
                                    className="object-cover w-full h-full"
                                />
                                <div className="mt-4">
                                    <h3 className="font-bold text-black font-montserrat text-2xl">
                                        The Quiet Witness
                                    </h3>

                                    <p className="text-[12px] lg:text-[14px] font-semibold  mt-1 text-black">
                                        Solo show by Abijith E.A
                                    </p>

                                    <p className="text-sm lg:text-[13px] font-medium text-[#646262] mt-1">
                                        Nov 10 to Dec 20 2025
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </section>

            <Footer />

        </>
    )
}