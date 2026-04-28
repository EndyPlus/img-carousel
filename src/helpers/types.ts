import type { ReactNode } from "react";

export interface ImageItem {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export interface FetchedData {
  data: ImageItem[] | null;
  error: string | null;
}

export interface CarouselListProps {
  list: ImageItem[] | null;
  saved: Set<string>;
  onSave: (id: string) => void;
}

export interface SavedImagesProps {
  list: ImageItem[] | null;
  saved: Set<string>;
  onUnsave: (id: string) => void;
}

export interface CarouselListItemProps {
  data: ImageItem;
  saved: Set<string>;
  onSave: (id: string) => void;
  isActive: boolean;
  itemWidth: number;
}

export interface NavButtonProps {
  onClick: () => void;
  children: ReactNode;
  className?: string;
}

export interface SavedImageItemProps {
  data: ImageItem;
  onUnsave: (id: string) => void;
}
