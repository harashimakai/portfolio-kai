export interface Artwork {
  id: string;
  title: string;
  shortTitle?: string;
  medium: string;
  year: string;
  shortDescription: string;
  fullDescription?: string;
  thumbnailUrl: string;
  thumbnailSrcSet?: string;
  expandedUrl?: string;
  imagePos?: string;
  extra?: boolean;
}
