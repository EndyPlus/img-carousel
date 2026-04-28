import { useEffect, useState } from "react";

export const useCarousel = () => {
  const [list, setList] = useState([]);
  const [saved, setSaved] = useState(new Set());

  function handleToggleSave(id: string) {
    setSaved((prevState) => {
      const newState = new Set(prevState);

      if (prevState.has(id)) {
        newState.delete(id);
      } else {
        newState.add(id);
      }

      return newState;
    });
  }

  useEffect(() => {
    async function fetchList() {
      try {
        const res = await fetch("https://picsum.photos/v2/list?limit=10");
        const data = await res.json();

        setList(data);
      } catch (err) {
        console.log(err);
      }
    }

    fetchList();
  }, []);

  return { list, saved, handleToggleSave };
};
