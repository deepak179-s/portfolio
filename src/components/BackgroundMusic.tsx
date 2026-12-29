"use client";

import { useEffect, useRef, useState } from "react";
import { VolumeX } from "lucide-react";
import toast from "react-hot-toast";

export default function BackgroundMusic() {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = player.current!;
    audio.volume = 0.15;
    let resume = false;
    const change = () => {
      if (document.hidden) {
        resume = !audio.paused;
        audio.pause();
      } else if (resume) {
        audio.play().catch(() => setPlaying(false));
      }
    };
    document.addEventListener("visibilitychange", change);
    return () => {
      document.removeEventListener("visibilitychange", change);
      audio.pause();
    };
  }, []);

  function toggle() {
    const audio = player.current!;
    if (audio.paused) audio.play().catch(() => toast.error("Audio is unavailable."));
    else audio.pause();
  }

  return (
    <>
      <audio ref={player} src="/sunflower.mp3" preload="none" loop
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" onClick={toggle} className="sound"
        aria-label={playing ? "Pause background music" : "Play background music"}>
        {playing ? <span className="equalizer"><i/><i/><i/><i/><i/></span> : <VolumeX size={19}/>}
      </button>
    </>
  );
}
