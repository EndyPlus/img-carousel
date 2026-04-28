import { useState, useEffect, useMemo } from "react";
import type { ImageItem } from "../helpers/types";

export const useCarousel = (list: ImageItem[] | null) => {
  const [displayList, setDisplayList] = useState<ImageItem[]>([]);

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [offset, setOffset] = useState(0);

  const [itemWidth, setItemWidth] = useState(300);
  const [isMobile, setIsMobile] = useState(false);

  const CENTER_INDEX = 5;

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;
      if (width <= 768) {
        setItemWidth(width);
        setIsMobile(true);
      } else if (width > 1920) {
        setItemWidth(500);
        setIsMobile(false);
      } else {
        setItemWidth(300);
        setIsMobile(false);
      }
    }

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    function initDisplayList() {
      if (list && list.length > 0) {
        const workList =
          list.length < 10 ? [...list, ...list, ...list] : [...list];
        setDisplayList(workList);
      }
    }

    initDisplayList();
  }, [list]);

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setOffset(-itemWidth);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setOffset(itemWidth);
  };

  const handleTransitionEnd = () => {
    setIsTransitioning(false);

    if (offset < 0) {
      setDisplayList(([first, ...rest]) => [...rest, first]);
    } else if (offset > 0) {
      setDisplayList((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
    }
    setOffset(0);
  };

  const translateX = useMemo(() => {
    if (isMobile) {
      const shift = CENTER_INDEX * itemWidth;
      return `${-shift + offset}px`;
    }
    const baseShift = itemWidth / 2 + CENTER_INDEX * itemWidth;
    return `calc(50% - ${baseShift}px + ${offset}px)`;
  }, [itemWidth, offset, isMobile]);

  return {
    displayList,
    isTransitioning,
    handleNext,
    handlePrev,
    handleTransitionEnd,
    translateX,
    itemWidth,
    CENTER_INDEX,
  };
};
