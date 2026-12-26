export interface ImageSource {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface VideoSource {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
}

export type MediaSource = ImageSource | VideoSource;
