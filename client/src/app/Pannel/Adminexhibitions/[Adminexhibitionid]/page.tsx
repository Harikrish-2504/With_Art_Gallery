"use client";

import { useState, PropsWithChildren } from "react";
import Image from "next/image";

import exhibition from "../../../../../public/images/exhibition1.png";
import work1 from "../../../../../public/images/work1.png";

const tabs = ["Works", "Overview", "Installation"];

const worksData = [
  { id: 1, artist: "Abijith E A", title: "Dimensions", year: "2023", image: work1 },
  { id: 2, artist: "Abijith E A", title: "Dimensions", year: "2023", image: work1 },
  { id: 3, artist: "Abijith E A", title: "Dimensions", year: "2023", image: work1 },
];


export default function Adminexhibitionid() {
  const [activeTab, setActiveTab] = useState("Works");

  const [showAddWork, setShowAddWork] = useState(false);
  const [showAddOverview, setShowAddOverview] = useState(false);
  const [showAddInstallation, setShowAddInstallation] = useState(false);

  const [works, setWorks] = useState(worksData);
  const [overview, setOverview] = useState("");

  // ✅ installation images
  const [installations, setInstallations] = useState<string[]>([]);
  const [tempInstallImage, setTempInstallImage] = useState<string | null>(null);

  /* ===== BUTTON LABEL ===== */
  const actionLabel =
    activeTab === "Works"
      ? "Add Works"
      : activeTab === "Overview"
      ? "Add Overview"
      : "Add Installation";

  /* ===== BUTTON ACTION ===== */
  const handleAddClick = () => {
    if (activeTab === "Works") setShowAddWork(true);
    if (activeTab === "Overview") setShowAddOverview(true);
    if (activeTab === "Installation") setShowAddInstallation(true);
  };

  return (
    <div className="admin-scroll h-screen bg-[#f4f4f4] overflow-y-auto px-6 py-8">
      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="relative h-80 lg:h-96 rounded-xl overflow-hidden mb-10">
          <Image src={exhibition} alt="Exhibition" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 h-full flex items-center">
            <div className="p-8 text-white">
              <h1 className="text-2xl font-semibold">The Quiet Witness</h1>
              <p className="text-sm">Solo show by Abijith E A</p>
            </div>
          </div>
        </div>

        {/* ================= TABS + ACTION ================= */}
       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">

          <div className="flex bg-[#4A4646] rounded-full p-1">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 text-sm rounded-full
                  ${activeTab === tab ? "bg-white text-black" : "text-white"}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={handleAddClick}
            className="bg-[#4A4646] text-white px-4 py-2 rounded-md text-sm"
          >
            {actionLabel}
          </button>
        </div>

        {/* ================= CONTENT ================= */}

        {/* WORKS */}
 {activeTab === "Works" && (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
    {works.map((work) => (
      <div key={work.id}>
        <div className="relative aspect-square bg-white rounded-lg overflow-hidden">
          <Image
            src={work.image}
            alt={work.title}
            fill
            className="object-cover"
          />
        </div>

        <h3 className="mt-3 text-sm font-semibold">
          {work.artist},
        </h3>
        <p className="text-sm text-gray-600">
          {work.title}
        </p>
        <p className="text-sm text-gray-500">
          {work.year}
        </p>
      </div>
    ))}
  </div>
)}


        {/* OVERVIEW */}
        {activeTab === "Overview" && (
          <div className="bg-white p-6 rounded-xl text-gray-700">
            {overview || "No overview added yet."}
          </div>
        )}

        {/* INSTALLATION (IMAGES) */}
        {activeTab === "Installation" && (
          <>
            {installations.length === 0 ? (
              <div className="bg-white p-12 rounded-xl text-center text-gray-400">
                No installation images added yet.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
                {installations.map((img, i) => (
                  <div key={i} className="relative aspect-square bg-white rounded-lg overflow-hidden">
                    <Image src={img} alt="Installation" fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* ================= MODALS ================= */}

      {showAddWork && (
        <Modal title="Add Work" onClose={() => setShowAddWork(false)}>
          <WorkForm />
        </Modal>
      )}

      {showAddOverview && (
        <Modal title="Add Overview" onClose={() => setShowAddOverview(false)}>
          <textarea
            className="w-full h-40 bg-gray-200 rounded-lg p-4"
            onChange={(e) => setOverview(e.target.value)}
          />
          <SubmitButton onClick={() => setShowAddOverview(false)} />
        </Modal>
      )}

      {showAddInstallation && (
        <Modal title="Add Installation Image" onClose={() => setShowAddInstallation(false)}>
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              e.target.files &&
              setTempInstallImage(URL.createObjectURL(e.target.files[0]))
            }
          />

          {tempInstallImage && (
            <div className="relative h-40 rounded-lg overflow-hidden">
              <Image src={tempInstallImage} alt="" fill className="object-cover" />
            </div>
          )}

          <SubmitButton
            onClick={() => {
              if (tempInstallImage) {
                setInstallations([...installations, tempInstallImage]);
                setTempInstallImage(null);
                setShowAddInstallation(false);
              }
            }}
          />
        </Modal>
      )}

         <style jsx>{`
          .admin-scroll {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .admin-scroll::-webkit-scrollbar {
            display: none;
          }
        `}</style>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function Modal({
  title,
  onClose,
  children,
}: PropsWithChildren<{ title: string; onClose: () => void }>) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="bg-white rounded-xl p-6 lg:w-full w-[85%] max-w-md z-10 ">
        <div className="flex justify-between mb-4">
          <h2 className="font-semibold">{title}</h2>
          <button onClick={onClose}>✕</button>
        </div>
        <div className="lg:space-y-4">{children}</div>
      </div>
    </div>
  );
}

function WorkForm() {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <form className="lg:space-y-4 pb-24 sm:pb-0">

      {/* ARTIST NAME */}
      <div>
        <label className="text-xs text-gray-400">Artist Name</label>
        <input
          className="w-full mt-1 bg-gray-200 rounded-lg px-4 py-2 text-sm outline-none"
          placeholder="Artist Name"
        />
      </div>

      {/* TITLE */}
      <div>
        <label className="text-xs text-gray-400">Title</label>
        <input
          className="w-full mt-1 bg-gray-200 rounded-lg px-4 py-2 text-sm outline-none"
          placeholder="Title"
        />
      </div>

      {/* YEAR + MEDIUM (ONE LINE ON PHONE) */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-gray-400">Year</label>
          <input
            className="w-full mt-1 bg-gray-200 rounded-lg px-4 py-2 text-sm outline-none"
            placeholder="Year"
          />
        </div>

        <div>
          <label className="text-xs text-gray-400">Medium</label>
          <input
            className="w-full mt-1 bg-gray-200 rounded-lg px-4 py-2 text-sm outline-none"
            placeholder="Medium"
          />
        </div>
      </div>

      {/* DIMENSION */}
      <div>
        <label className="text-xs text-gray-400">Dimension</label>
        <input
          className="w-full mt-1 bg-gray-200 rounded-lg px-4 py-2 text-sm outline-none"
          placeholder="Dimension"
        />
      </div>

      {/* IMAGE UPLOAD */}
      <div>
        <label className="text-xs text-gray-400 mb-2 block">
          Work Image
        </label>

        <div className="flex items-center gap-3">
          <label className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer text-xl shrink-0">
            +
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setPreview(URL.createObjectURL(e.target.files[0]));
                }
              }}
            />
          </label>

          {preview && (
            <div className="relative w-16 h-16 rounded-lg overflow-hidden">
              <Image
                src={preview}
                alt="Preview"
                fill
                className="object-cover"
              />
            </div>
          )}
        </div>
      </div>

      {/* STICKY SUBMIT (PHONE) */}
      <div className="fixed sm:static bottom-0 left-0 w-full bg-white px-5 py-4 border-t">
        <button
          type="submit"
          className="w-full bg-[#4A4646] text-white py-3 rounded-full text-sm"
        >
          SUBMIT
        </button>
      </div>
    </form>
  );
}



function SubmitButton({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-[#4A4646] text-white py-2 rounded-full"
    >
      SUBMIT
    </button>
  );
}
