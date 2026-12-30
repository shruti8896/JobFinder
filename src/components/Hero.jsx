import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero relative grid overflow-hidden text-white">
      <div className="hero-copy relative z-10 self-center">
        <h1>
          Find your
          <br /> <em>next role.</em>
        </h1>
        <p>Explore opportunities across software, fashion, design, and more.</p>
        <a
          href="#jobs"
          className="inline-block rounded-lg bg-[#d7fa80] px-4 py-3 text-sm font-semibold text-[#12241a] hover:bg-lime-200"
        >
          Explore jobs
        </a>
      </div>
      <div className="hero-art pointer-events-none relative">
        <div className="orbit orbit-outer" />
        <div className="orbit orbit-middle" />
        <div className="orbit orbit-inner" />
        <span className="orbit-dot orbit-dot-top" />
        <span className="orbit-dot orbit-dot-bottom" />
        <span className="hero-tile grid aspect-square place-items-center">
          <img src="/favicon.svg" alt="" />
        </span>
      </div>
    </section>
  );
}

export default Hero;
