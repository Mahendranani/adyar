"use client";
import { useState, useEffect, useRef } from "react";

export default function FlashPage() {
  const [isVisible, setIsVisible] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    // Check if user has already seen the splash screen in this session
    const hasSeenSplash = sessionStorage.getItem("hasSeenSplash");
    if (hasSeenSplash) {
      setIsVisible(false);
    }
  }, []);

  const handleSkip = () => {
    sessionStorage.setItem("hasSeenSplash", "true");
    setIsVisible(false);
  };

  const handleVideoEnded = () => {
    handleSkip();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[99999] bg-black flex items-center justify-center overflow-hidden transition-opacity duration-1000">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnded}
        className="absolute inset-0 w-full h-full object-cover z-0 pt-0"
      >
        <source src="/videos/hero-videos/logo.mp4" type="video/mp4" />
      </video>

      {/* Overlay Overlay for better contrast */}
      <div className="absolute inset-0 bg-black/30 z-10"></div>

      {/* Skip Button */}
      <button
        onClick={handleSkip}
        className="absolute bottom-10 right-10 z-20 px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-medium tracking-widest uppercase text-xs hover:bg-white/20 transition-all duration-300 group"
      >
        <span className="flex items-center gap-2">
          Skip
          <svg
            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 5l7 7-7 7M5 5l7 7-7 7"
            />
          </svg>
        </span>
      </button>

      {/* Branding or Loader (Optional) */}
      <div className="relative z-20 text-center animate-pulse">
        {/* You can add a small logo or text here if needed */}
      </div>
    </div>
  );
}
