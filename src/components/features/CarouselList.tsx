import styles from "./CarouselList.module.css";

import { CarouselListItem } from "../ui/CarouselListItem";

export const CarouselList = ({ list, saved, onSave }) => {
  return (
    <div className={styles.container}>
      <button>prev</button>
      <ul>
        {list && (
          <>
            {list.map((itemData) => (
              <CarouselListItem
                key={itemData.id}
                data={itemData}
                saved={saved}
                onSave={onSave}
              />
            ))}
          </>
        )}
      </ul>
      <button>next</button>
    </div>
  );
};
