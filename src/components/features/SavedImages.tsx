import styles from "./SavedImages.module.css";
import { SavedImageItem } from "../ui/SavedImageItem";
import type { ImageItem, SavedImagesProps } from "../../helpers/types";

export const SavedImages = ({ list, saved, onUnsave }: SavedImagesProps) => {
  const savedList =
    list && list.filter((item: ImageItem) => saved.has(item.id));

  if (savedList && savedList.length === 0) return null;

  return (
    <div className={styles.container}>
      <h3>Saved Collection</h3>
      <ul>
        {savedList &&
          savedList.map((item: ImageItem) => (
            <SavedImageItem key={item.id} data={item} onUnsave={onUnsave} />
          ))}
      </ul>
    </div>
  );
};
