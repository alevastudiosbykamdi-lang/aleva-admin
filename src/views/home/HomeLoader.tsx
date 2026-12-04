
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const AlevaLoader = () => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".aleva-line", {
        scaleX: 0,
        duration: 1,
        ease: "power2.out",
      })
        .from(
          ".aleva-title",
          {
            opacity: 0,
            y: 12,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .from(
          ".aleva-subtitle",
          {
            opacity: 0,
            duration: 1,
          },
          "-=0.5",
        )
        .from(
          ".aleva-loading",
          {
            opacity: 0,
            duration: 0.8,
          },
          "-=0.3",
        );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={container} className="aleva-minimal-loader">
      <div className="aleva-loader-content">
        <div className="aleva-line" />

        <h1 className="aleva-title">ALEVA</h1>

        <p className="aleva-subtitle">S T U D I O S</p>

        <div className="aleva-loading">
          <span className="aleva-loading-ring" />
          <span>PREPARING YOUR EXPERIENCE</span>
        </div>
      </div>
    </div>
  );
};

export default AlevaLoader;
