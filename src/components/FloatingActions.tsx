"use client";

import { useEffect, useState } from "react";
import { schoolInfo } from "@/data/schoolContent";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="floating-actions">
      <a
        href={schoolInfo.social.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="floating-btn floating-whatsapp"
        aria-label="Chat on WhatsApp"
        title="Chat with School Office on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
      {showTop && (
        <button
          type="button"
          className="floating-btn floating-top"
          aria-label="Scroll to top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <i className="fas fa-arrow-up"></i>
        </button>
      )}
    </div>
  );
}
