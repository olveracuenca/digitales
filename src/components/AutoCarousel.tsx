"use client";

import { useState, useEffect } from "react";

export default function AutoCarousel({ photos }: { photos: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!photos || photos.length === 0) return;
    if (currentIndex >= photos.length) {
      setCurrentIndex(0);
    }
  }, [photos, currentIndex]);

  useEffect(() => {
    if (!photos || photos.length <= 1) return;
    
    // Auto-advance every 5 seconds
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [photos]);

  if (!photos || photos.length === 0) return null;

  return (
    <div style={{ position: "relative", width: "100%", height: "300px", overflow: "hidden", borderRadius: "12px", background: "rgba(0,0,0,0.25)" }}>
      {photos.map((url, i) => (
        <div
          key={`${url}-${i}`}
          style={{
            position: "absolute",
            inset: 0,
            opacity: currentIndex === i ? 1 : 0,
            transition: "opacity 0.8s ease-in-out",
            zIndex: currentIndex === i ? 1 : 0,
            pointerEvents: currentIndex === i ? "auto" : "none",
          }}
        >
          {/* Fondo difuminado para rellenar espacios sin recortar la foto */}
          <img
            src={url}
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "blur(18px) brightness(0.55)",
              transform: "scale(1.12)",
            }}
          />
          {/* Foto completa centrada sin recortes */}
          <img 
            src={url} 
            alt={`Foto ${i + 1}`} 
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              objectFit: "contain",
              zIndex: 1,
            }} 
          />
        </div>
      ))}
      {/* Indicator dots */}
      {photos.length > 1 && (
        <div style={{ position: "absolute", bottom: "10px", width: "100%", display: "flex", justifyContent: "center", gap: "6px", zIndex: 10 }}>
          {photos.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(i);
              }}
              aria-label={`Ver foto ${i + 1}`}
              style={{ 
                width: currentIndex === i ? "14px" : "6px", 
                height: "6px", 
                borderRadius: "999px",
                border: "none",
                padding: 0,
                cursor: "pointer",
                background: currentIndex === i ? "white" : "rgba(255,255,255,0.45)",
                transition: "all 0.3s ease"
              }} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
