import Image from "next/image";
import styles from "./ImagePlaceholder.module.css";

export function ImagePlaceholder({
  title,
  hint,
  src,
  showHeader = true,
  maxHeight,
  linkToSrc = false,
}: {
  title: string;
  hint?: string;
  src?: string;
  showHeader?: boolean;
  maxHeight?: number;
  linkToSrc?: boolean;
}) {
  return (
    <section className={styles.wrap} aria-label={title}>
      {showHeader ? (
        <div className={styles.header}>
          <div className={styles.title}>{title}</div>
          {hint ? <div className={styles.hint}>{hint}</div> : null}
        </div>
      ) : null}

      <div className={styles.box} style={maxHeight ? { height: maxHeight } : undefined}>
        {src ? (
          linkToSrc ? (
            <a className={styles.link} href={src} target="_blank" rel="noreferrer">
              <Image
                src={src}
                alt={title}
                fill
                sizes="(max-width: 560px) 100vw, 560px"
                className={styles.img}
              />
            </a>
          ) : (
            <Image
              src={src}
              alt={title}
              fill
              sizes="(max-width: 560px) 100vw, 560px"
              className={styles.img}
            />
          )
        ) : (
          <div className={styles.placeholderText}>Image placeholder</div>
        )}
      </div>
    </section>
  );
}

