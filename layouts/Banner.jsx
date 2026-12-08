import Button from "@/components/Button";
import Container from "@/components/Container";
import Image from "next/image";
import React from "react";

const Banner = () => {
  return (
    <section className="relative bg-secondary overflow-hidden">
      {/* Right-half Hero Portrait (replaces gray area on desktop) */}
      <div className="hidden lg:block absolute top-0 right-0 w-[44%] h-full">
        <Image
          src="/images/banner-hero.jpg"
          alt="safwan Nibors Portrait"
          fill
          priority
          className="object-cover object-top"
        />
      </div>

      <div className="relative z-10 py-20 lg:py-36">
        <Container>
          <div className="lg:w-[55%]">
            <h2 className="lg:text-[100px] text-[50px] text-center lg:text-left font-bold font-Vollkorn text-white lg:leading-27.75">
              Hello!
            </h2>
            <h1 className="lg:text-[84px] text-[46px] text-center lg:text-left font-bold font-Vollkorn text-white lg:leading-24">
              I’m safwan Nibors
            </h1>
            <p className="pt-3.5 text-[20px] font-jost lg:w-167.5 text-white/70 text-center lg:text-left">
              I’am freelance{" "}
              <span className="text-white font-medium">UI/UX Designer</span>{" "}
              based in Indonesia who loves to craft attractive design
              experiences for the web.
            </p>

            {/* Mobile Portrait */}
            <div className="lg:hidden relative h-72 w-full max-w-sm mx-auto mt-8 overflow-hidden rounded">
              <Image
                src="/images/banner-hero.jpg"
                alt="safwan Nibors Portrait"
                fill
                priority
                className="object-cover object-top"
              />
            </div>

            {/* Banner Button */}
            <a
              href="#contact"
              className="mt-10 cursor-pointer w-fit mx-auto lg:mx-0 block"
            >
              <Button btnText={"Contact Me"} />
            </a>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default Banner;
