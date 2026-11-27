import React, { useEffect, useRef, useState } from "react";
import lyrics from "./lyrics";

import snowmanSong from "../assets/snowman.mp3";
import coverImg from "../assets/snowman-cover.jpg";

const formatTime = (s) => {
  if (!s || isNaN(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${sec}`;
};

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const boxRef = useRef(null);
  const dragRef = useRef(null);
  const lineRefs = useRef([]);

  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [loop, setLoop] = useState(true);
  const [minimized, setMinimized] = useState(false);
  const [showLyrics, setShowLyrics] = useState(true);
  const [pos, setPos] = useState(null); 

  useEffect(() => {
    const w = Math.min(320, window.innerWidth - 32);
    setPos({
      x: window.innerWidth - w - 30,
      y: window.innerHeight - 300,
    });
  }, []);

  useEffect(() => {
    const onResize = () =>
      setPos((p) => (p ? clamp(p.x, p.y) : p));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const clamp = (x, y) => {
    const box = boxRef.current;
    const w = box ? box.offsetWidth : 320;
    const h = box ? box.offsetHeight : 100;
    return {
      x: Math.min(Math.max(0, x), Math.max(0, window.innerWidth - w)),
      y: Math.min(Math.max(0, y), Math.max(0, window.innerHeight - h)),
    };
  };

  const onPointerDown = (e) => {
    dragRef.current = {
      dx: e.clientX - pos.x,
      dy: e.clientY - pos.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    setPos(clamp(e.clientX - dragRef.current.dx, e.clientY - dragRef.current.dy));
  };
  const onPointerUp = () => {
    dragRef.current = null;
  };

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.play();
      setPlaying(true);
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  const seek = (e) => {
    const t = Number(e.target.value);
    audioRef.current.currentTime = t;
    setCurrent(t);
  };

  let activeLine = -1;
  for (let i = 0; i < lyrics.length; i++) {
    if (current >= lyrics[i].time) activeLine = i;
  }

  useEffect(() => {
    if (showLyrics && activeLine >= 0 && lineRefs.current[activeLine]) {
      lineRefs.current[activeLine].scrollIntoView({
        block: "center",
        behavior: "smooth",
      });
    }
  }, [activeLine, showLyrics]);

  const progress = duration ? (current / duration) * 100 : 0;

  if (!pos) return null;

  return (
    <div
      ref={boxRef}
      style={{ left: pos.x, top: pos.y }}
      className="fixed z-30 w-[calc(100vw-2rem)] max-w-xs"
    >
      <audio
        ref={audioRef}
        src={snowmanSong}
        loop={loop}
        onTimeUpdate={(e) => setCurrent(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={() => setPlaying(false)}
      />

      <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_8px_32px_rgba(58,74,255,0.35)] text-white overflow-hidden">
        <div className="flex items-center gap-3 p-3">
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{ touchAction: "none" }}
            className="flex flex-1 items-center gap-3 min-w-0 cursor-grab active:cursor-grabbing select-none"
            title="Drag to move"
          >
            <img
              src={coverImg}
              alt="Snowman cover"
              draggable={false}
              className={`h-12 w-12 rounded-full object-cover border border-white/30 ${
                playing ? "animate-[spin_8s_linear_infinite]" : ""
              }`}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Snowman</p>
              <p className="text-xs text-white/60 truncate">
                    Let it snow, let it glow ✨
              </p>
            </div>
          </div>

          <button
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-600 cursor-pointer"
          >
            {playing ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            onClick={() => setMinimized(!minimized)}
            aria-label="Toggle controls"
            className="text-white/70 hover:text-white cursor-pointer px-1"
          >
            {minimized ? "▲" : "▼"}
          </button>
        </div>

        {!minimized && (
          <div className="px-4 pb-4 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-[11px] text-white/70">
              <span className="w-8">{formatTime(current)}</span>
              <input
                type="range"
                min="0"
                max={duration || 0}
                step="0.1"
                value={current}
                onChange={seek}
                className="flex-1 h-1 cursor-pointer appearance-none rounded-full"
                style={{
                  background: `linear-gradient(to right, #3b82f6 ${progress}%, rgba(255,255,255,0.25) ${progress}%)`,
                }}
              />
              <span className="w-8 text-right">{formatTime(duration)}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-white/70">Vol</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="flex-1 h-1 cursor-pointer appearance-none rounded-full"
                style={{
                  background: `linear-gradient(to right, #3b82f6 ${
                    volume * 100
                  }%, rgba(255,255,255,0.25) ${volume * 100}%)`,
                }}
              />
              <button
                onClick={() => setLoop(!loop)}
                className={`text-xs rounded-full px-3 py-0.5 border cursor-pointer ${
                  loop
                    ? "bg-blue-500 border-blue-500"
                    : "border-white/30 text-white/70"
                }`}
              >
                Loop
              </button>
              <button
                onClick={() => setShowLyrics(!showLyrics)}
                className={`text-xs rounded-full px-3 py-0.5 border cursor-pointer ${
                  showLyrics
                    ? "bg-blue-500 border-blue-500"
                    : "border-white/30 text-white/70"
                }`}
              >
                Lyrics
              </button>
            </div>

            {showLyrics && (
              <div className="h-32 overflow-hidden rounded-2xl bg-black/20 border border-white/10 p-3 text-center">
                {lyrics.length === 0 ? (
                  <p className="text-xs text-white/60">
                    No lyrics added yet. Add them in lyrics.js
                  </p>
                ) : (
                  lyrics.map((line, i) => (
                    <p
                      key={i}
                      ref={(el) => (lineRefs.current[i] = el)}
                      className={`text-sm py-1 transition-all ${
                        i === activeLine
                          ? "text-white font-semibold"
                          : "text-white/40"
                      }`}
                    >
                      {line.text}
                    </p>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MusicPlayer;