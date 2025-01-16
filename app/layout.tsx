import type { Metadata } from "next";
import "./globals.css";

import localFont from "next/font/local";

import ibmPlexSans = localFont( {
  src : [
      {path: "./fonts/IBMPlexSans-Regular.woff", weight: "400", style: "normal"},
      {path: "./fonts/IBMPlexSans-Medium.woff", weight: "500", style: "normal"},
      {path: "./fonts/IBMPlexSans-SemiBold.woff", weight: "600", style: "normal"},
      {path: "./fonts/IBMPlexSans-Bold.woff", weight: "700", style: "normal"},
  ],
});
 
const bebasNeue = localFont({
  src: [
    { path: "/fonts/BebasNeue-Regulae.ttf", weight: "400", style: "normal" },
  ],
  variable: "--bebas-neue",
});

export const metadata: Metadata = {
  title: "BookWise",
  description: "BookWise is a book borrowing university library management solution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ibmPlexSans.class} ${bebasNeue.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
