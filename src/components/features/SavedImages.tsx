import styles from "./SavedImages.module.css";

import { SavedImageItem } from "../ui/SavedImageItem";

export const SavedImages = ({ list, saved }) => {
  return (
    <div className={styles.container}>
      <h2>Saved Images</h2>
      <ul>
        {saved.size > 0 &&
          list &&
          list.map((itemData) => {
            if (!saved.has(itemData.id)) return;

            return <SavedImageItem key={itemData.id} data={itemData} />;
          })}
      </ul>
    </div>
  );
};
