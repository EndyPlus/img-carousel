import styles from "./Main.module.css";

import { CarouselSection } from "./CarouselSection";

export const Main = () => {
  return (
    <main className={styles.main}>
      {/* <section>Possible content here</section> */}

      <CarouselSection />

      {/* <section>Possible content here</section> */}
    </main>
  );
};
