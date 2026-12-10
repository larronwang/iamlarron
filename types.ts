export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  imageUrl: string;
  year: string;
  role: string;
  designAdvisor?: string; // New field for design mentorship
  displaySize?: 'large' | 'medium' | 'small';
  schematicImages?: string[]; // Technical design documentation images
  videoUrl?: string; // Optional YouTube or video link
  videoLabel?: string; // Custom label for the video section
  videoPosition?: 'before' | 'after'; // Whether to show video before or after schematics
  videoPoster?: string; // Optional still shown before a self-hosted video plays
  videoCaption?: string; // Optional caption beside the play icon under the video
  extraVideos?: { label: string; url: string; poster?: string; caption?: string }[]; // Further self-hosted videos shown under the main one
  downloadUrl?: string; // Optional download link
  externalUrl?: string; // Generic external link (e.g., "View", "Demo")
  externalUrlLabel?: string; // Label for the external link button
  extraLinks?: { label: string; url: string }[]; // Further links shown under the main button (e.g. prototype entries)
  tools?: string[];
  status?: string;
  caseStudy?: { heading: string; body: string }[];
  imageCaptions?: string[];
  gallery?: GallerySpread[]; // Optional magazine-style layout for schematicImages
}

// A magazine spread: images are indices into schematicImages
export interface GallerySpread {
  layout: 'image-left' | 'image-right' | 'row' | 'wide';
  images: number[];
  imageSpan?: 4 | 5 | 6 | 7;
  kicker?: string;
  title?: string;
  text?: string;
  quote?: string;
}

export type SectionId = 'home' | 'portfolio' | 'about' | 'contact';
