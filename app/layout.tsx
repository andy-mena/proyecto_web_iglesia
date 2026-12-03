import type { Metadata } from "next";
import { Lora, Source_Sans_3 } from "next/font/google";
import Navbar from "./components/Navbar";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Iglesia Cristiana del Dios Vivo",
  description:
    "Sitio web oficial de la Iglesia Cristiana del Dios Vivo. Conoce nuestros eventos, ministerios y prédicas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${lora.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-[#111827]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
