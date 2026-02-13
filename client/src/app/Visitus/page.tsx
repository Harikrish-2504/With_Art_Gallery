"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function VisitUs() {
  return (
    <>
      <Navbar />

      <section className="lg:py-24 py-12">
        <div className="custom_container">
          <div className="flex justify-around items-center">
            
            {/* LEFT CONTENT */}
            <div className="grid grid-cols-1 items-center">
             <div>
                 <h1 className="font-semibold font-monstret lg:text-3xl text-xl mb-6">
                VISIT US
              </h1>
             </div>

              <div>
                <p className="text-sm lg:text-[15px] font-normal text-black lg:leading-8 mb-8 max-w-xl">
                WITH ARTE Gallery, located in the heart of Jew Town, Mattancherry,
                is a contemporary art space that bridges heritage and modern
                artistic expression, creating a platform for meaningful cultural
                exchange.
              </p>
              </div>

              {/* Address */}
              <div className="mb-6 ">
                <h3 className="font-semibold mb-2 text-lg lg:tex-xl">Address</h3>
                <p className="lg:text-[15px] text-sm text-black font-medium">
                  Jew Town, Kappalandimukku, Mattancherry, Kochi, Kerala 682002
                </p>
              </div>

              {/* Open Time */}
              <div>
                <h3 className="font-semibold text-lg lg:tex-xl mb-4">Open Time</h3>

                <ul className="space-y-2 text-sm lg:text-[15px] text-black font-medium">
                  <li className="flex justify-between max-w-xs">
                    <span>Monday</span>
                    <span>10am – 7:30pm</span>
                  </li>
                  <li className="flex justify-between max-w-xs">
                    <span>Tuesday</span>
                    <span>10am – 7:30pm</span>
                  </li>
                  <li className="flex justify-between max-w-xs">
                    <span>Wednesday</span>
                    <span>10am – 7:30pm</span>
                  </li>
                  <li className="flex justify-between max-w-xs">
                    <span>Thursday</span>
                    <span>10am – 7:30pm</span>
                  </li>
                  <li className="flex justify-between max-w-xs">
                    <span>Friday</span>
                    <span>10am – 7:30pm</span>
                  </li>
                  <li className="flex justify-between max-w-xs">
                    <span>Saturday</span>
                    <span>10am – 7:30pm</span>
                  </li>
                  <li className="flex justify-between max-w-xs">
                    <span>Sunday</span>
                    <span>10am – 7:30pm</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* RIGHT MAP */}
            <div className="w-full max-w-2xl h-80 lg:h-96">
              <iframe
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=WITHARTE%20Gallery%20Mattancherry&output=embed"
              ></iframe>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
