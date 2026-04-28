import styles from "./CarouselSection.module.css";

import { useCarousel } from "../../hooks/useCarousel";
import { CarouselList } from "../features/CarouselList";
import { SavedImages } from "../features/SavedImages";

export const CarouselSection = () => {
  const { list, saved, handleToggleSave } = useCarousel();

  return (
    <section className={styles.section}>
      <CarouselList list={list} saved={saved} onSave={handleToggleSave} />
      <SavedImages list={list} saved={saved} />
    </section>
  );
};
