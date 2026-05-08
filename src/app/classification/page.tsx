import { AppShell } from "@/components/AppShell/AppShell";
import { ImagePlaceholder } from "@/components/ImagePlaceholder/ImagePlaceholder";
import styles from "./styles.module.css";

export default function ClassificationPage() {
  return (
    <AppShell activeTab="classification">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Classification & Diagnostics</h1>
      </div>

      <div className={styles.stack}>
        <ImagePlaceholder title="Bamford classification diagram" src="/images/new%20Bamford.jpg" showHeader={false} />
      </div>
    </AppShell>
  );
}

