import styles from "./CarouselListItem.module.css";

export const CarouselListItem = ({
  data,
  saved,
  onSave,
  isActive,
  itemWidth,
}) => {
  const { download_url, author, id } = data;
  const isSelected = saved.has(id);

  const classes = [
    styles.item,
    isActive ? styles.active : "",
    isSelected ? styles.selected : "",
  ].join(" ");

  return (
    <li
      className={classes}
      style={{ width: `${itemWidth}px` }}
      onClick={() => onSave(id)}
    >
      <div className={styles.imageWrapper}>
        <img src={download_url} alt={author} className={styles.image} />
      </div>
    </li>
  );
};
