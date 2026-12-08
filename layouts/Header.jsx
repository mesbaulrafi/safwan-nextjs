'use client'

import Image from "next/image";
import Logo from "../public/logo.png";
import React, { useEffect, useState } from "react";
import Container from "@/components/Container";
import Modal from "@/components/ui/Modal";
import { FaBars, FaXmark } from "react-icons/fa6";

const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Services", href: "#services", id: "services" },
  { label: "About", href: "#about", id: "about" },
  { label: "Portfolio", href: "#portfolio", id: "portfolio" },
  { label: "Contact", href: "#contact", id: "contact" },
  { label: "Blog", href: "#blog", id: "blog" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      if (window.scrollY < 100) {
        setActiveId("home");
        return;
      }

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (isAtBottom) {
        setActiveId(navLinks[navLinks.length - 1].id);
        return;
      }

      let currentSection = "home";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            currentSection = link.id;
          }
        }
      }
      setActiveId(currentSection);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  const handleDownloadPdf = () => {
    const cvContent = [
      "ZARROR NIBORS - UI/UX & Product Designer",
      "Email: contact@zarror.design",
      "",
      "EXPERIENCE:",
      "- Senior Product Designer | Studio Z (2022 - Present)",
      "- UI/UX Designer | Creative Lab (2019 - 2022)",
      "",
      "SKILLS:",
      "- Graphic Design (70%)",
      "- Web Designing (85%)",
      "- Brand Design (100%)",
      "- Web Development (40%)",
      "",
      "EDUCATION:",
      "- B.Sc. in Multimedia & Creative Technology",
    ].join("\n");

    const blob = new Blob([cvContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Zarror-Nibors-CV.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-[999] pointer-events-auto bg-white/95 backdrop-blur-sm py-3.5 transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "border-b border-gray-100"
        }`}
      >
        <Container>
          <div className="flex justify-between items-center">
            {/* Logo -> Scroll to Home */}
            <a
              href="#home"
              onClick={() => handleLinkClick("home")}
              className="cursor-pointer transition-transform duration-200 hover:scale-105 focus:outline-none"
              aria-label="Go to Home"
            >
              <Image src={Logo} alt="Logo" priority />
            </a>

            {/* Desktop Menu */}
            <nav className="hidden lg:block">
              <ul className="flex flex-row gap-x-8 items-center font-jost">
                {navLinks.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={() => handleLinkClick(link.id)}
                        className={`relative py-1 cursor-pointer text-[15px] transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#E06D53] after:transition-all after:duration-300 ${
                          isActive
                            ? "text-[#E06D53] font-medium after:w-full"
                            : "text-[#063B3B] hover:text-[#E06D53] after:w-0 hover:after:w-full"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Compact Download CV Button */}
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-wide font-jost rounded bg-[#E06D53] text-white hover:bg-[#063B3B] transition-colors duration-200 cursor-pointer shadow-xs"
            >
              Download CV
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 flex items-center justify-center text-[#063B3B] hover:text-[#E06D53] text-xl transition-colors duration-200 cursor-pointer"
            >
              {menuOpen ? <FaXmark /> : <FaBars />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              menuOpen
                ? "max-h-96 opacity-100 pt-4 pb-5 border-t border-gray-100 mt-3"
                : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
            <ul className="flex flex-col gap-y-3.5 items-center font-jost">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => handleLinkClick(link.id)}
                      className={`relative py-1 cursor-pointer text-[15px] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#E06D53] after:transition-all after:duration-200 ${
                        isActive
                          ? "text-[#E06D53] font-medium after:w-full"
                          : "text-[#063B3B] hover:text-[#E06D53] after:w-0"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setCvOpen(true);
                }}
                className="px-4 py-2 text-xs font-medium tracking-wide font-jost rounded bg-[#E06D53] text-white hover:bg-[#063B3B] transition-colors duration-200 cursor-pointer"
              >
                Download CV
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* CV Preview Modal */}
      <Modal
        isOpen={cvOpen}
        onClose={() => setCvOpen(false)}
        title="Curriculum Vitae"
      >
        <div className="space-y-4 font-jost text-sm text-[#5C6B6A]">
          <div className="border-b border-gray-100 pb-3">
            <h4 className="font-Vollkorn text-xl font-bold text-[#063B3B]">
              Zarror Nibors
            </h4>
            <p className="text-[#E06D53] font-medium">
              UI/UX &amp; Product Designer
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-[#063B3B] mb-1">Experience</h5>
            <ul className="list-disc list-inside space-y-1">
              <li>Senior Product Designer — Studio Z (2022 – Present)</li>
              <li>UI/UX Designer — Creative Lab (2019 – 2022)</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-[#063B3B] mb-1">Skills</h5>
            <p>
              Graphic Design (70%) • Web Designing (85%) • Brand Design (100%) •
              Web Development (40%)
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-[#063B3B] mb-1">Education</h5>
            <p>B.Sc. in Multimedia &amp; Creative Technology</p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="px-4 py-2 text-xs font-medium font-jost rounded bg-[#E06D53] text-white hover:bg-[#063B3B] transition-colors duration-200 cursor-pointer"
            >
              Download CV File
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Header;