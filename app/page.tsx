"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import confetti from "canvas-confetti";
import { config } from "@/config";

function InvitationContent() {
  const searchParams = useSearchParams();
  const guestName = searchParams.get("name") || "";
  
  const [showContent, setShowContent] = useState(false);
  const [hasConfirmed, setHasConfirmed] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Autoplay music on first interaction (browser requires user gesture)
  useEffect(() => {
    const startMusic = () => {
      if (audioRef.current && !musicStarted) {
        audioRef.current.play().catch(() => {});
        setMusicStarted(true);
      }
    };

    // Try autoplay (works on some browsers)
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setMusicStarted(true);
      }).catch(() => {
        // Autoplay blocked, wait for user interaction
        document.addEventListener("click", startMusic, { once: true });
        document.addEventListener("touchstart", startMusic, { once: true });
      });
    }

    return () => {
      document.removeEventListener("click", startMusic);
      document.removeEventListener("touchstart", startMusic);
    };
  }, [musicStarted]);

  // Confetti burst on load
  useEffect(() => {
    const timer = setTimeout(() => {
      // First burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#c41e3a", "#165b33", "#f8b229", "#ffffff"],
      });

      // Side bursts
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#c41e3a", "#f8b229"],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#165b33", "#f8b229"],
        });
      }, 300);

      setShowContent(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Create snowflakes
  useEffect(() => {
    const createSnowflake = () => {
      const snowflake = document.createElement("div");
      snowflake.className = "snowflake";
      snowflake.innerHTML = "❄";
      snowflake.style.left = Math.random() * 100 + "vw";
      snowflake.style.animationDuration = Math.random() * 3 + 4 + "s";
      snowflake.style.opacity = String(Math.random() * 0.6 + 0.2);
      snowflake.style.fontSize = Math.random() * 1 + 0.8 + "rem";
      document.body.appendChild(snowflake);

      setTimeout(() => snowflake.remove(), 7000);
    };

    const interval = setInterval(createSnowflake, 400);
    return () => clearInterval(interval);
  }, []);

  const handleConfirm = () => {
    // Big celebration confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#c41e3a", "#165b33", "#f8b229"],
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#c41e3a", "#165b33", "#f8b229"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setHasConfirmed(true);

    // Send RSVP to Google Sheets
    if (config.googleSheetWebhook) {
      fetch(config.googleSheetWebhook, {
        method: "POST",
        mode: "no-cors", // Required for Google Apps Script
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: guestName || "Khách",
          time: new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
        }),
      }).catch(() => {}); // Ignore errors silently
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Music - Autoplay */}
      {config.musicUrl && (
        <audio ref={audioRef} src={config.musicUrl} loop autoPlay />
      )}

      {/* Music indicator */}
      {musicStarted && (
        <div className="fixed top-4 right-4 z-50 text-2xl animate-bounce">
          🎵
        </div>
      )}

      {/* Tap to start music hint (shows only if autoplay blocked) */}
      {!musicStarted && (
        <div className="fixed top-4 right-4 z-50 bg-white/10 text-white/70 px-3 py-2 rounded-full text-sm">
          👆 Tap để bật nhạc
        </div>
      )}

      {/* Main Card */}
      <div
        className={`animated-border max-w-lg w-full bg-black/80 backdrop-blur-sm rounded-2xl p-8 card-glow transition-all duration-1000 ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-christmas-gold text-sm uppercase tracking-widest mb-2">
            ✨ {config.teamName} kính mời ✨
          </p>
          
          {/* Personalized name */}
          {guestName && (
            <p className="text-2xl md:text-3xl text-white font-bold mb-4 animate-float">
              👋 {guestName}
            </p>
          )}
          
          <h1 className="text-4xl md:text-5xl font-bold text-white glow-text mb-4">
            🎄 {config.title}
          </h1>
          <p className="text-gray-300 italic text-lg">"{config.subtitle}"</p>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-christmas-gold to-transparent" />
          <span className="text-christmas-gold">🎅</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-christmas-gold to-transparent" />
        </div>

        {/* Event Info */}
        <div className="space-y-4 mb-8">
          <div className="flex items-start gap-3">
            <span className="text-2xl">📅</span>
            <div>
              <p className="text-white font-semibold">{config.event.date}</p>
              <p className="text-christmas-gold text-lg font-bold">
                {config.event.time}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">📍</span>
            <div>
              <p className="text-white font-semibold">{config.event.venue}</p>
              <p className="text-gray-400 text-sm">{config.event.address}</p>
              <a
                href={config.event.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-christmas-green hover:text-christmas-gold text-sm inline-flex items-center gap-1 mt-1 transition-colors"
              >
                🗺️ Xem Google Maps →
              </a>
            </div>
          </div>
        </div>

        {/* Agenda - Simple 2 items */}
        <div className="bg-white/5 rounded-xl p-5 mb-8">
          <h2 className="text-christmas-gold font-semibold mb-4 text-center">
            🎯 Chương trình
          </h2>
          <div className="space-y-3">
            {config.agenda.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <span className="text-gray-200">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RSVP Button = Confetti */}
        {!hasConfirmed ? (
          <button
            onClick={handleConfirm}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-christmas-red via-christmas-gold to-christmas-green text-white font-bold text-lg hover:scale-105 transition-transform active:scale-95 animate-glow"
          >
            🎉 Xác nhận tham dự! 🎉
          </button>
        ) : (
          <div className="text-center py-4">
            <p className="text-christmas-gold text-xl font-bold mb-2">
              ✅ Đã xác nhận!
            </p>
            <p className="text-gray-400 text-sm">
              Hẹn gặp {guestName ? guestName : "bạn"} tại buổi tiệc! 🥳
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <p className="text-gray-500 text-xs mt-8 text-center">
        Made with ❤️ by {config.teamName}
      </p>
    </main>
  );
}

export default function InvitationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-christmas-gold text-2xl animate-pulse">🎄 Loading...</div>
      </div>
    }>
      <InvitationContent />
    </Suspense>
  );
}
