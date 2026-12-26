// Types

interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface Flight {
  src: string;
  frame: string | null;
  time: number;
  from: Box;
  to: Box | null;
  zoom: number;
}

interface Takeoff {
  src: string;
  from: Box;
  zoom?: number;
  frame?: string | null;
  time?: number;
}

type Listener = (flight: Flight | null) => void;

// Constants

const LANDING_WAIT_MS = 2500;
const FRAME_TYPE = "image/jpeg";
const FRAME_QUALITY = 0.92;

// Store

let flight: Flight | null = null;
let timer = 0;
const listeners = new Set<Listener>();

const emit = () => listeners.forEach((listener) => listener(flight));

export const coverFlight = {
  current: () => flight,
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  start({ src, from, zoom = 1, frame = null, time = 0 }: Takeoff) {
    window.clearTimeout(timer);
    flight = { src, frame, time, from, to: null, zoom };
    timer = window.setTimeout(coverFlight.finish, LANDING_WAIT_MS);
    emit();
  },
  land(to: Box) {
    if (!flight) return;
    window.clearTimeout(timer);
    flight = { ...flight, to };
    emit();
  },
  finish() {
    window.clearTimeout(timer);
    flight = null;
    emit();
  },
};

// Frame

export function frameOf(video: HTMLVideoElement) {
  if (video.readyState < video.HAVE_CURRENT_DATA) return null;
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const context = canvas.getContext("2d");
  if (!context) return null;
  try {
    context.drawImage(video, 0, 0);
    return canvas.toDataURL(FRAME_TYPE, FRAME_QUALITY);
  } catch {
    return null;
  }
}
