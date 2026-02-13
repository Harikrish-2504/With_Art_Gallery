"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Contactus() {
  return (

    <>
    <Navbar/>
    <section className="lg:py-20 py-10">
      <div className="custom_container">

        {/* PAGE TITLE */}
        <h2 className="text-black font-semibold text-lg lg:text-2xl mb-8">
          CONTACT US
        </h2>

        {/* BLACK CONTAINER */}
        <div className="bg-black rounded-md p-4 lg:p-16">
          <div className="flex flex-col lg:flex-row justify-around lg:items-center">

            {/* LEFT – FORM */}
            <div>
              <h3 className="text-white lg:text-4xl text-xl font-semibold mb-6">
                Information
              </h3>

              <div className="bg-white rounded-xl lg:p-8 p-4">

                {/* NAME */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6  mb-6">
                  <div>
                    <label className=" font-semibold lg:text-sm text-xs  text-[#D9D9D9]">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 px-3 py-2 mt-1 text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className=" font-semibold lg:text-sm text-xs text-[#D9D9D9]">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 px-3 py-2 mt-1 text-sm outline-none"
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div className="mb-6">
                  <label className=" font-semibold lg:text-sm text-xs text-[#D9D9D9]">
                    Enter email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    className="w-full border border-gray-300 px-3 py-2 mt-1 text-sm outline-none"
                  />
                </div>

                {/* SUBJECT */}
                <div className="mb-6">
                  <label className=" font-semibold lg:text-sm text-xs text-[#D9D9D9]">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 px-3 py-2 mt-1 text-sm outline-none"
                  />
                </div>

                {/* MESSAGE */}
                <div className="mb-8">
                  <label className=" font-semibold lg:text-sm text-xs text-[#D9D9D9]">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    className="w-full border border-gray-300 px-3 py-2 mt-1 text-sm outline-none resize-none"
                  />
                </div>

                {/* SUBMIT */}
                <div className="text-center">
                  <button className="bg-[#4A4A4A] text-white px-8 py-2 text-xs lg:text-sm rounded-md hover:bg-black transition">
                    SUBMIT
                  </button>
                </div>

              </div>
            </div>

            {/* RIGHT – ADDRESS */}
            <div className="text-white flex flex-col space-y-18  lg:space-y-32 mt-10 lg:mt-0">

              <div>
                <h3 className="font-semibold text-lg lg:text-2xl mb-4">
                  Address
                </h3>

                <p className="text-sm lg:text-lg font-light leading-6">
                  Jew Town, Kappalandimukku,<br />
                  Mattancherry, Kochi, Kerala<br />
                  682002
                </p>
              </div>

              <div>
                <p className="text-sm font-light lg:text-lg">
                  For enquiries regarding the Gallery,<br />
                  please contact<br />
                  <span className="font-medium">+91 9633249362</span>
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
    <Footer/>
    </>
  );
}
