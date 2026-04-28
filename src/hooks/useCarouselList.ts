import { useEffect, useState } from "react";
import { fetchList } from "../services/fetchList";
import type { ImageItem } from "../helpers/types";

export const useCarouselList = () => {
  const [list, setList] = useState<ImageItem[] | null>(null);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);

  function handleToggleSave(id: string) {
    setSaved((prevState) => {
      const newState = new Set(prevState);
      if (newState.has(id)) {
        newState.delete(id);
      } else {
        newState.add(id);
      }
      return newState;
    });
  }

  useEffect(() => {
    async function initList() {
      const { data, error } = await fetchList();

      if (error) {
        setError(error);
        console.error("Carousel Error:", error);
        return;
      }

      if (data) {
        setList(data);
      }
    }

    initList();
  }, []);

  return { list, saved, error, handleToggleSave };
};
