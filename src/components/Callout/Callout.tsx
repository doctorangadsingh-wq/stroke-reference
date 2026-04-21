import styles from "./Callout.module.css";

export type CalloutVariant = "danger" | "info" | "warning";

export function Callout({
  title,
  children,
  variant = "info",
}: {
  title: string;
  children: React.ReactNode;
  variant?: CalloutVariant;
}) {
  const className =
    variant === "danger"
      ? styles.danger
      : variant === "warning"
        ? styles.warning
        : styles.info;

  return (
    <div className={className} role={variant === "danger" ? "alert" : "note"}>
      <div className={styles.title}>{title}</div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}

