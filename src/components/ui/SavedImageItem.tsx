import styles from "./SavedImageItem.module.css";

export const SavedImageItem = ({ data, onUnsave }) => {
  const { download_url, url, id } = data;

  return (
    <li className={styles.item}>
      {/* 1. Маленька картинка */}
      <img src={download_url} alt="preview" className={styles.thumbnail} />

      {/* 2. Текстовий URL */}
      <a href={url} target="_blank" rel="noreferrer" className={styles.urlLink}>
        {url}
      </a>

      {/* 3. Кнопка SVG для відкриття/скачування */}
      <a
        href={download_url}
        target="_blank"
        rel="noreferrer"
        className={styles.actionBtn}
        title="Download"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      </a>

      {/* 4. Кнопка SVG для видалення */}
      <button
        onClick={() => onUnsave(id)}
        className={`${styles.actionBtn} ${styles.deleteBtn}`}
        title="Delete"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </li>
  );
};
