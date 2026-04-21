import Link from "next/link";
import { AppShell } from "@/components/AppShell/AppShell";
import { Card } from "@/components/Card/Card";
import { ImagePlaceholder } from "@/components/ImagePlaceholder/ImagePlaceholder";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import styles from "./styles.module.css";

export default function ConsentsHomePage() {
  return (
    <AppShell activeTab="consents">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Procedural Consent Guides</h1>
      </div>

      <ImagePlaceholder title="PEG" src="/images/peg.jpg" showHeader={false} />

      <SectionHeader title="Choose a guide" />
      <div className={styles.stack}>
        <Link href="/consents/peg" className={styles.link}>
          <Card>
            <div className={styles.cardTitle}>PEG consent</div>
            <div className={styles.cardBody}>Description, indications, risks, preparation, capacity.</div>
          </Card>
        </Link>
        <Link href="/consents/ngt" className={styles.link}>
          <Card>
            <div className={styles.cardTitle}>NGT insertion consent</div>
            <div className={styles.cardBody}>Description, indication, risks, typical ward issues.</div>
          </Card>
        </Link>
      </div>
    </AppShell>
  );
}

