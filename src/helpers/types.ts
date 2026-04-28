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
