"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface HeroVideoProps {
  src: string;
  poster: string;
}

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function HeroVideo({ src, poster }: HeroVideoProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isClient) return;
    const video = videoRef.current;
    if (!video) return;

    // Ensure DOM attributes/properties are set before calling play()
    // (React's muted prop alone isn't always respected by iOS Safari on dynamic mount)
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    let cancelled = false;
    let cleanupGesture: (() => void) | null = null;

    const markReady = () => {
      if (!cancelled) setReady(true);
    };

    const tryPlay = () => {
      if (cancelled || !video) return;
      const promise = video.play();
      if (promise !== undefined) {
        promise
          .then(markReady)
          .catch(() => {
            // Mobile autoplay blocked (e.g. iOS Low Power Mode): retry on first touch/click
            if (cleanupGesture || cancelled) return;
            const onGesture = () => {
              cleanupGesture?.();
              cleanupGesture = null;
              video.muted = true;
              video.play().then(markReady).catch(() => {});
            };
            cleanupGesture = () => {
              window.removeEventListener("touchstart", onGesture);
              window.removeEventListener("click", onGesture);
            };
            window.addEventListener("touchstart", onGesture, {
              passive: true,
              once: true,
            });
            window.addEventListener("click", onGesture, { once: true });
          });
      }
    };

    if (video.readyState >= 2) {
      markReady();
    }

    tryPlay();

    return () => {
      cancelled = true;
      cleanupGesture?.();
    };
  }, [isClient, src]);

  if (!isClient) return null;

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onLoadedData={() => setReady(true)}
      onCanPlay={() => setReady(true)}
      onPlaying={() => setReady(true)}
      className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-700 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
