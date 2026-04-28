import styles from "./NavButton.module.css";

export const NavButton = ({ onClick, children, className = "" }) => {
  const isRight = children === ">";
  const label = isRight ? "Next slide" : "Previous slide";

  return (
    <button
      className={[styles.navBtn, className].filter(Boolean).join(" ")}
      onClick={onClick}
      aria-label={label}
    >
      <span className={styles.icon}>{children}</span>
    </button>
  );
};
