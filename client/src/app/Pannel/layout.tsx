"use client";

import React, { useState } from "react";
import { Montserrat, Roboto } from "next/font/google";
import Sidebar from "../Pannel/sidebar/page";
import Adminnavbar from "../Pannel/Adminnavbar/page";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${roboto.variable} antialiased`}>

        {/* NAVBAR */}
        <Adminnavbar onMenuClick={() => setSidebarOpen(true)} />

        {/* MAIN LAYOUT */}
        <div className="flex h-screen">

          {/* SIDEBAR */}
          <Sidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          {/* CONTENT */}
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}
