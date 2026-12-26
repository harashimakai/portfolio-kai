import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

import useInViewPlayback from "../../hooks/useInViewPlayback";
import type { VideoSource } from "../../types/media";

// Constants

const ICONS = {
  Pause: "M10 9v6m4-6v6",
  Play: "M15.53 11.057c.546.31.819.464.91.666a.67.67 0 0 1 0 .554c-.091.202-.364.356-.91.666l-6.368 3.614c-.546.31-.818.464-1.042.44a.695.695 0 0 1-.488-.276c-.132-.179-.132-.488-.132-1.107V8.386c0-.619 0-.928.132-1.107a.695.695 0 0 1 .488-.277c.224-.023.496.132 1.042.441l6.369 3.614Z",
  Restart:
    "M3.975 9.885c1.153-4.234 5.579-6.747 9.885-5.613 3.331.878 5.615 3.683 5.943 6.869m.002.015-.002-.015m0 0 .043.026L21.5 8.703m-1.697 2.438-2.478-1.545m2.7 4.519c-1.153 4.234-5.579 6.747-9.885 5.613-3.331-.878-5.615-3.683-5.943-6.869m-.002-.015.002.015m0 0-.043-.026L2.5 15.297m1.697-2.438 2.478 1.545",
};

// Types

interface Props extends VideoSource {
  startAt?: number;
  hold?: boolean;
  eager?: boolean;
}

interface ControlProps {
  action: keyof typeof ICONS;
  label: string;
  onClick: () => void;
}

// Control

function Control({ action, label, onClick }: ControlProps) {
  return (
    <button
      type="button"
      className="loop-video-control"
      aria-label={`${action} video: ${label}`}
      onClick={onClick}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path d={ICONS[action]} />
      </svg>
    </button>
  );
}

// Loop video

export default function LoopVideo({
  src,
  poster,
  label,
  width,
  height,
  startAt = 0,
  hold = false,
  eager = false,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [choice, setChoice] = useState<boolean | null>(null);
  const calm = useReducedMotion();
  const wanted = choice ?? !calm;

  // Playback

  useInViewPlayback(ref, wanted && !hold);

  useEffect(() => {
    const video = ref.current;
    if (video && startAt) video.currentTime = startAt;
  }, [startAt]);

  const restart = () => {
    const video = ref.current;
    if (!video) return;
    video.currentTime = 0;
    setChoice(true);
    video.play().catch(() => undefined);
  };

  return (
    <div className="loop-video">
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        preload={eager ? "auto" : "none"}
        aria-label={label}
        muted
        loop
        playsInline
        disablePictureInPicture
      />
      <div className="loop-video-controls">
        <Control
          action={wanted ? "Pause" : "Play"}
          label={label}
          onClick={() => setChoice(!wanted)}
        />
        <Control
          action="Restart"
          label={label}
          onClick={restart}
        />
      </div>
    </div>
  );
}
