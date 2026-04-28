import styles from "./CarouselList.module.css";
import { CarouselListItem } from "../ui/CarouselListItem";
import { NavButton } from "../ui/NavButton";
import { useCarousel } from "../../hooks/useCarousel";
import type { CarouselListProps } from "../../helpers/types";

export const CarouselList = ({ list, saved, onSave }: CarouselListProps) => {
  const {
    displayList,
    isTransitioning,
    handleNext,
    handlePrev,
    handleTransitionEnd,
    translateX,
    itemWidth,
    CENTER_INDEX,
  } = useCarousel(list);

  if (!displayList.length) return null;

  return (
    <div className={styles.container}>
      <NavButton onClick={handlePrev} className={styles.navBtnPrev}>
        &lt;
      </NavButton>

      <div className={styles.viewport}>
        <ul
          className={styles.track}
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translateX(${translateX})`,
            transition: isTransitioning ? "transform 0.5s ease" : "none",
          }}
        >
          {displayList.map((item, index) => (
            <CarouselListItem
              key={`${item.id}-${index}`}
              data={item}
              saved={saved}
              onSave={onSave}
              isActive={index === CENTER_INDEX}
              itemWidth={itemWidth}
            />
          ))}
        </ul>
      </div>

      <NavButton onClick={handleNext} className={styles.navBtnNext}>
        &gt;
      </NavButton>
    </div>
  );
};
