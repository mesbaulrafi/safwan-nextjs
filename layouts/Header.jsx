'use client'

import Image from "next/image";
import Logo from "../public/logo.png";
import React, { useEffect, useState } from "react";
import Container from "@/components/Container";
import Button from "@/components/Button";
import Modal from "@/components/ui/Modal";
import { FaBars, FaXmark } from "react-icons/fa6";

const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Portfolio", href: "#portfolio", id: "portfolio" },
  { label: "Blog", href: "#blog", id: "blog" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveId(link.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setActiveId(id);
    setMenuOpen(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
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
    const blob = new Blob([cvContent], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Zarror-Nibors-CV.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-sm py-2.5 transition-shadow duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <Container>
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home", "home")}
              className="cursor-pointer transition-transform duration-200 hover:scale-105"
            >
              <Image src={Logo} alt="Logo" />
            </a>

            {/* Desktop Menu */}
            <nav className="hidden lg:block">
              <ul className="flex flex-row gap-x-10.75 items-center font-jost">
                {navLinks.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href, link.id)}
                        className={`relative py-1 cursor-pointer text-[18px] transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 ${
                          isActive
                            ? "text-primary font-medium after:w-full"
                            : "text-secondary hover:text-primary after:w-0 hover:after:w-full"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Desktop Nav Button */}
            <div
              onClick={() => setCvOpen(true)}
              className="hidden lg:block transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Button btnText={"Download CV"} />
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden w-10 h-10 flex items-center justify-center text-secondary hover:text-primary text-xl transition-colors duration-200 cursor-pointer"
            >
              {menuOpen ? <FaXmark /> : <FaBars />}
            </button>
          </div>

          {/* Mobile Menu with smooth slide-down */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              menuOpen
                ? "max-h-96 opacity-100 pt-4 pb-6 border-t border-gray-100 mt-3"
                : "max-h-0 opacity-0"
            }`}
          >
            <ul className="flex flex-col gap-y-4 items-center font-jost">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    className={`cursor-pointer text-[18px] transition-colors duration-300 ${
                      activeId === link.id
                        ? "text-primary font-medium"
                        : "text-secondary hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div
              onClick={() => {
                setMenuOpen(false);
                setCvOpen(true);
              }}
              className="mt-5 flex justify-center"
            >
              <Button btnText={"Download CV"} />
            </div>
          </div>
        </Container>
      </header>

      <Modal
        isOpen={cvOpen}
        onClose={() => setCvOpen(false)}
        title="Curriculum Vitae"
      >
        <div className="space-y-4 font-jost text-sm text-[#5C6B6A]">
          <div className="border-b border-gray-100 pb-3">
            <h4 className="font-Vollkorn text-xl font-bold text-secondary">
              Zarror Nibors
            </h4>
            <p className="text-primary font-medium">
              UI/UX &amp; Product Designer
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-secondary mb-1">Experience</h5>
            <ul className="list-disc list-inside space-y-1">
              <li>Senior Product Designer — Studio Z (2022 – Present)</li>
              <li>UI/UX Designer — Creative Lab (2019 – 2022)</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-secondary mb-1">Skills</h5>
            <p>
              Graphic Design (70%) • Web Designing (85%) • Brand Design (100%) •
              Web Development (40%)
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-secondary mb-1">Education</h5>
            <p>B.Sc. in Multimedia &amp; Creative Technology</p>
          </div>
          <div className="pt-2">
            <div onClick={handleDownloadPdf} className="inline-block">
              <Button btnText="Download PDF" />
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Header;
