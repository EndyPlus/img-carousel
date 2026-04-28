import styles from "./CarouselSection.module.css";

import { useCarouselList } from "../../hooks/useCarouselList";
import { CarouselList } from "../features/CarouselList";
import { SavedImages } from "../features/SavedImages";

export const CarouselSection = () => {
  const { list, saved, handleToggleSave } = useCarouselList();

  return (
    <section className={styles.section}>
      <CarouselList list={list} saved={saved} onSave={handleToggleSave} />
      <SavedImages list={list} saved={saved} onUnsave={handleToggleSave} />
    </section>
  );
};
