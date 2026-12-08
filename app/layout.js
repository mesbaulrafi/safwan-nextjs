import { Jost, Vollkorn } from "next/font/google";
import "./globals.css";
import Header from "@/layouts/Header";
import Footer from "@/layouts/Footer";

const vollkorn = Vollkorn({
  variable: "--font-vollkorn",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const jost = Jost({
  variable: "--font-jost",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Zarror Nibors — UI/UX & Product Designer Portfolio",
  description:
    "Freelance UI/UX Designer & Product Designer crafting scalable digital experiences, mobile apps, and modern web applications.",
  keywords: ["UI/UX Designer", "Product Designer", "Web Design", "Portfolio", "Zarror Nibors"],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Zarror Nibors — UI/UX & Product Designer",
    description:
      "Freelance UI/UX Designer crafting attractive design experiences for web and mobile.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${vollkorn.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
