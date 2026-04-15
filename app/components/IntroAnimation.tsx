"use client";
import { useEffect, useState } from "react";

export default function IntroAnimation() {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit" | "done">("enter");

  useEffect(() => {
    // enter → hold
    const t1 = setTimeout(() => setPhase("hold"), 1000);
    // hold → exit
    const t2 = setTimeout(() => setPhase("exit"), 2400);
    // exit → done (unmount)
    const t3 = setTimeout(() => setPhase("done"), 3600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      style={{
        backgroundColor: "#000",
        opacity: phase === "exit" ? 0 : 1,
        transition: phase === "exit" ? "opacity 1.2s cubic-bezier(0.4,0,0.2,1)" : "none",
        pointerEvents: phase === "exit" ? "none" : "all",
      }}
    >
      {/* Animated grid lines */}
      <div className="absolute inset-0" style={{ opacity: 0.07 }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={`v${i}`}
            className="absolute top-0 bottom-0 w-px bg-white"
            style={{ left: `${(i + 1) * 10}%` }}
          />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`h${i}`}
            className="absolute left-0 right-0 h-px bg-white"
            style={{ top: `${(i + 1) * 12.5}%` }}
          />
        ))}
      </div>

      {/* Corner brackets */}
      {[
        { top: "10%", left: "8%",  borderTop: "2px solid white", borderLeft: "2px solid white" },
        { top: "10%", right: "8%", borderTop: "2px solid white", borderRight: "2px solid white" },
        { bottom: "10%", left: "8%",  borderBottom: "2px solid white", borderLeft: "2px solid white" },
        { bottom: "10%", right: "8%", borderBottom: "2px solid white", borderRight: "2px solid white" },
      ].map((style, i) => (
        <div
          key={i}
          className="absolute w-8 h-8 sm:w-12 sm:h-12"
          style={{
            ...style,
            opacity: phase === "enter" ? 0 : 1,
            transition: "opacity 0.6s ease 0.4s",
          }}
        />
      ))}

      {/* Center content */}
      <div className="relative text-center px-4">

        {/* Top line */}
        <div
          className="mx-auto mb-6 sm:mb-8 h-px bg-white"
          style={{
            width: phase === "enter" ? "0%" : "200px",
            transition: "width 0.8s cubic-bezier(0.4,0,0.2,1) 0.2s",
          }}
        />

        {/* Name */}
        <div className="overflow-hidden mb-1">
          <h1
            className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-widest text-white uppercase"
            style={{
              transform: phase === "enter" ? "translateY(100%)" : "translateY(0)",
              transition: "transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s",
              letterSpacing: "0.15em",
            }}
          >
            Himanshu
          </h1>
        </div>

        {/* Role */}
        <div className="overflow-hidden mb-6 sm:mb-8">
          <p
            className="text-sm sm:text-base lg:text-lg tracking-[0.4em] text-white/60 uppercase font-light"
            style={{
              transform: phase === "enter" ? "translateY(100%)" : "translateY(0)",
              transition: "transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.5s",
            }}
          >
            Frontend Developer
          </p>
        </div>

        {/* Bottom line */}
        <div
          className="mx-auto h-px bg-white"
          style={{
            width: phase === "enter" ? "0%" : "200px",
            transition: "width 0.8s cubic-bezier(0.4,0,0.2,1) 0.6s",
          }}
        />

        {/* Loading bar */}
        <div className="mt-8 sm:mt-10 mx-auto w-32 sm:w-48 h-px bg-white/20 overflow-hidden rounded-full">
          <div
            className="h-full bg-white rounded-full"
            style={{
              width: phase === "enter" ? "0%" : phase === "hold" ? "100%" : "100%",
              transition: phase === "enter"
                ? "width 1.2s cubic-bezier(0.4,0,0.2,1) 0.4s"
                : "none",
            }}
          />
        </div>
      </div>

      {/* Diagonal wipe overlay on exit */}
      <div
        className="absolute inset-0 bg-white"
        style={{
          clipPath: phase === "exit"
            ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
            : "polygon(0 0, 0 0, 0 100%, 0 100%)",
          transition: phase === "exit"
            ? "clip-path 0.7s cubic-bezier(0.4,0,0.2,1) 0s"
            : "none",
          opacity: phase === "exit" ? 1 : 0,
        }}
      />
    </div>
  );
}
