"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import abijith from "../../../public/images/Abijith.png";

const artists = [
  {
    id: "abijith-ea",
    name: "Abijith E A",
    image: abijith,
  },
  {
    id: "abijith-ea-2",
    name: "Abijith E A",
    image: abijith,
  },
  {
    id: "abijith-ea-3",
    name: "Abijith E A",
    image: abijith,
  },
];

export default function Artists() {
  return (
    <>
      <Navbar />

      <section className="lg:py-20 py-10">
        <div className="custom_container">
          <h1 className="font-semibold font-monstret lg:text-3xl text-xl mb-6 text-black">
            ARTISTS
          </h1>

          <div className="grid lg:grid-cols-3 grid-cols-1 gap-10">
            {artists.map((artist) => (
              <Link
                key={artist.id}
                href={`/Artists/${artist.id}`}
                className="group cursor-pointer"
              >
                <div className="relative w-full h-[60vh] overflow-hidden">
                  <Image
                    src={artist.image}
                    alt={artist.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <p className="font-semibold uppercase lg:text-2xl text-sm text-center mt-4">
                  {artist.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
