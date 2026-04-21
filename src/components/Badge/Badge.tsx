import styles from "./Badge.module.css";

export type BadgeVariant = "dose" | "critical" | "timeframe" | "route";

export function Badge({
  children,
  variant = "dose",
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
}) {
  const className =
    variant === "critical"
      ? styles.critical
      : variant === "timeframe"
        ? styles.timeframe
        : variant === "route"
          ? styles.route
          : styles.dose;

  return <span className={className}>{children}</span>;
}

