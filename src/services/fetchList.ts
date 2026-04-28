import type { FetchedData, ImageItem } from "../helpers/types";

export const fetchList = async (): Promise<FetchedData> => {
  try {
    const res = await fetch("https://picsum.photos/v2/list?limit=10");

    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);
    }

    const data: ImageItem[] = await res.json();
    return { data, error: null };
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "An unknown error occurred";
    return { data: null, error: errorMessage };
  }
};
