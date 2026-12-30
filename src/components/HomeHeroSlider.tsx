"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

export default function HomeHeroSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = heroSlides[activeIdx];
  const heroBg = withBasePath("/uploads/campus/school-greenery.jpg");

  return (
    <section
      className="page-hero home-hero"
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        background: `linear-gradient(105deg, var(--dark-green) 0%, var(--dark-green) 45%, rgba(15,61,38,0.85) 45%, rgba(15,61,38,0.7) 100%), url('${heroBg}') center/cover`,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "55%",
          height: "100%",
          background:
            "url('data:image/svg+xml,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 100 100\\'><circle cx=\\'50\\' cy=\\'50\\' r=\\'40\\' fill=\\'none\\' stroke=\\'%23C9A227\\' stroke-width=\\'0.5\\' opacity=\\'0.1\\'/><circle cx=\\'50\\' cy=\\'50\\' r=\\'30\\' fill=\\'none\\' stroke=\\'%23C9A227\\' stroke-width=\\'0.5\\' opacity=\\'0.1\\'/><circle cx=\\'50\\' cy=\\'50\\' r=\\'20\\' fill=\\'none\\' stroke=\\'%23C9A227\\' stroke-width=\\'0.5\\' opacity=\\'0.1\\'/></svg>')",
          backgroundSize: "200px",
          opacity: 0.3,
        }}
      ></div>
      <div className="container home-hero-grid">
        <div className="home-hero-content">
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(201,162,39,0.15)",
              border: "1px solid rgba(201,162,39,0.3)",
              padding: "8px 16px",
              borderRadius: "50px",
              fontSize: "13px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "1px",
              color: "#F5E6A3",
              marginBottom: "24px",
            }}
          >
            <i
              className="fas fa-award"
              style={{ color: "var(--accent-gold)" }}
            ></i>{" "}
            {slide.badge}
          </div>
          <h1 className="home-hero-title">
            {slide.titleStart}
            <span style={{ color: "var(--accent-gold)" }}>
              {slide.titleAccent}
            </span>
            {slide.titleEnd}
          </h1>
          <p className="home-hero-subtitle">{slide.subtitle}</p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <Link href="/admissions" className="btn btn-primary">
              <i className="fas fa-user-plus"></i> Apply for Admission
            </Link>
            <Link
              href="/about"
              className="btn"
              style={{
                background: "transparent",
                color: "var(--white)",
                border: "2px solid rgba(255,255,255,0.3)",
              }}
            >
              <i className="fas fa-play-circle"></i> Explore Our Campus
            </Link>
          </div>
          <div className="hero-dots" aria-label="Hero slide controls">
            {heroSlides.map((s, idx) => (
              <button
                key={s.badge}
                type="button"
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setActiveIdx(idx)}
                className={`hero-dot${activeIdx === idx ? " active" : ""}`}
              />
            ))}
          </div>
          <div className="home-hero-stats">
            <div>
              <h3 className="home-hero-stat-num">17+</h3>
              <p className="home-hero-stat-label">Years of Experience</p>
            </div>
            <div>
              <h3 className="home-hero-stat-num">5k+</h3>
              <p className="home-hero-stat-label">Happy Students</p>
            </div>
            <div>
              <h3 className="home-hero-stat-num">50+</h3>
              <p className="home-hero-stat-label">Professional Teachers</p>
            </div>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div
            className="home-hero-decor"
            style={{
              position: "absolute",
              bottom: "-20px",
              left: "-20px",
              width: "150px",
              height: "150px",
              background: "var(--accent-gold)",
              borderRadius: "20px",
              zIndex: -1,
              opacity: 0.8,
            }}
          ></div>
          <div
            className="home-hero-decor"
            style={{
              position: "absolute",
              top: "-20px",
              right: "-20px",
              width: "100px",
              height: "100px",
              border: "3px solid var(--accent-gold)",
              borderRadius: "20px",
              zIndex: -1,
            }}
          ></div>
          <div
            style={{
              position: "relative",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "var(--shadow-xl)",
            }}
          >
            <img
              src={withBasePath(slide.image)}
              alt={slide.imageAlt}
              className="home-hero-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
