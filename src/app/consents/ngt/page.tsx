import Link from "next/link";
import { AppShell } from "@/components/AppShell/AppShell";
import { Card } from "@/components/Card/Card";
import { ImagePlaceholder } from "@/components/ImagePlaceholder/ImagePlaceholder";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import styles from "../subpage.module.css";

export default function NgtConsentPage() {
  return (
    <AppShell activeTab="consents">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>NGT Insertion Consent</h1>
        <Link className={styles.backLink} href="/consents">
          Back to Consents
        </Link>
      </div>

      <ImagePlaceholder title="NGT image" src="/images/ngt.png" showHeader={false} />

      <SectionHeader title="Description" />
      <div className={styles.stack}>
        <Card>
          <ul className={styles.ul}>
            <li>Feeding tube placed through the nose and sits in the stomach.</li>
            <li>Bypasses muscles affected by stroke.</li>
          </ul>
          <div className={styles.note}>
            Short-term solution post-stroke. Typically used for up to 4–6 weeks; then long-term feeding can be discussed (PEG vs risk feeding).
          </div>
        </Card>
      </div>

      <SectionHeader title="Indication" />
      <div className={styles.stack}>
        <Card>
          <ul className={styles.ul}>
            <li>Enteral route bypassing muscles affected by stroke</li>
            <li>Route for nutrition + medications</li>
            <li>Avoidance of aspiration pneumonia</li>
          </ul>
        </Card>
      </div>

      <SectionHeader title="Risks / side effects" />
      <div className={styles.stackBottom}>
        <Card>
          <ul className={styles.ul}>
            <li>Agitation (may require use of mittens)</li>
            <li>Nose/throat discomfort</li>
            <li>Misplacement</li>
            <li>Tube blockage/displacement</li>
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}

