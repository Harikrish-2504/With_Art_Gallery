"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import abijith from "../../../../public/images/Abijith.png";

const artistData: Record<string, any> = {
    "abijith-ea": {
        name: "Abijith E A",
        image: abijith,
        description: [
            "Abijith E A (b. 1997) is a multidisciplinary artist based in Kochi, Kerala. His practice spans various mediums, including sculpture, painting, and kinetic art.",

            "Abijith earned his Master of Fine Arts (MFA) from RLV College of Fine Arts. His work is deeply rooted in examining the complexities of the human condition, exploring themes across physical, psychological, and socio-political spectrums.",

            "His notable career highlights include participation in the prestigious 2019 Kochi-Muziris Biennale (Students' Section) and receiving recognition from the Kerala Lalithakala Akademi. His art has been featured in several exhibitions across the region."
        ],
    },
};

export default function Artistid() {
    const params = useParams();

    // ✅ IMPORTANT: Match folder name exactly
    const artist = artistData[params.Artistid as string];

    if (!artist) {
        return (
            <>
                <Navbar />
                <div className="py-20 text-center">Artist not found</div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />

            <section className="lg:py-20 py-10">
                <div className="custom_container">
                    <h1 className="font-semibold font-monstret lg:text-3xl text-xl mb-8 text-black">
                        ARTISTS
                    </h1>

                    <div className="flex flex-col lg:flex-row justify-around gap-14 items-start">
                        {/* Text */}
                        <div className="max-w-4xl space-y-6">
                            {artist.description.map((para: string, index: number) => (
                                <p
                                    key={index}
                                    className="font-normal lg:text-lg text-sm max-w-4xl leading-relaxed"
                                >
                                    {para}
                                </p>
                            ))}
                        </div>


                        {/* Image */}
                        <div className="">
                            <Image
                                src={artist.image}
                                alt={artist.name}
                                width={400}
                                height={520}
                                className="object-cover h-[70vh]"
                            />

                            <p className="text-black font-semibold uppercase lg:text-2xl text-sm text-center mt-4">
                                {artist.name}
                            </p>
                        </div>



                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
