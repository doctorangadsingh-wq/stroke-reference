import styles from "./StepList.module.css";

export function StepList({
  steps,
}: {
  steps: Array<{ title: string; body?: string }>;
}) {
  return (
    <ol className={styles.list}>
      {steps.map((s, idx) => (
        <li key={`${s.title}-${idx}`} className={styles.item}>
          <div className={styles.stepNum}>{idx + 1}</div>
          <div className={styles.content}>
            <div className={styles.title}>{s.title}</div>
            {s.body ? <div className={styles.body}>{s.body}</div> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

