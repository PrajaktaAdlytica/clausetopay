import React, { useEffect, useRef, useState } from "react";
import { img } from "./ui";

export function Opening() {
  const [playing, setPlaying] = useState(() => {
    try {
      return (
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        !sessionStorage.getItem("ctp.opened") &&
        !location.hash
      );
    } catch {
      return false;
    }
  });
  const scene = useRef(null);
  useEffect(() => {
    if (!playing) return;
    const finish = () => {
      setPlaying(false);
      try {
        sessionStorage.setItem("ctp.opened", "1");
      } catch {}
    };
    const escape = (e) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", escape);
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", finish);
    const tl = window.gsap.timeline({ onComplete: finish });
    tl.fromTo(
      scene.current.querySelector("img"),
      { scale: 1.22, xPercent: 2 },
      { scale: 1, xPercent: 0, duration: 2.4, ease: "power2.out" },
    )
      .fromTo(
        scene.current.querySelector(".filmcaption"),
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55 },
        0.12,
      )
      .to(
        scene.current,
        { clipPath: "inset(0 0 100% 0)", duration: 0.75, ease: "power3.inOut" },
        2,
      );
    return () => {
      tl.kill();
      window.removeEventListener("keydown", escape);
      media.removeEventListener("change", finish);
    };
  }, [playing]);
  return playing ? (
    <div className="opening" ref={scene}>
      <img src={img("floor")} alt="Opening view of the packing floor" />
      <div className="filmcaption">
        <span className="eyebrow">North Annex · Fictional shift</span>
        <strong>22:00</strong>
        <span>Shift begins · 4 November</span>
      </div>
      <button
        onClick={() => {
          try {
            sessionStorage.setItem("ctp.opened", "1");
          } catch {}
          setPlaying(false);
        }}
      >
        Skip opening ↓
      </button>
    </div>
  ) : (
    <button className="replay" onClick={() => setPlaying(true)}>
      Replay opening ↻
    </button>
  );
}
