import { AppShell } from "@/components/AppShell/AppShell";
import { Card } from "@/components/Card/Card";
import { ImagePlaceholder } from "@/components/ImagePlaceholder/ImagePlaceholder";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import styles from "./styles.module.css";

export default function WardPage() {
  return (
    <AppShell activeTab="ward">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Ward Duties & Discharge</h1>
        <p className={styles.subtitle}>Common resident jobs, what families ask, and discharge destinations.</p>
      </div>

      <ImagePlaceholder
        title="Ward image"
        src="/images/strokeward1.png"
        showHeader={false}
        maxHeight={140}
        linkToSrc
      />

      <SectionHeader title="Common jobs as resident on stroke" />
      <div className={styles.stack}>
        <Card>
          <ul className={styles.ul}>
            <li>Requesting post-stroke investigations</li>
            <li>Consenting for NGT + PEG</li>
            <li>ReSPECT form discussions</li>
            <li>
              Updating family (often asked: will speech/weakness improve? discharge destination?)
            </li>
            <li>Reviewing worsening neurology</li>
          </ul>
        </Card>
      </div>

      <SectionHeader title="Discharge destinations" />
      <div className={styles.stackBottom}>
        <Card>
          <ul className={styles.ul}>
            <li>Home</li>
            <li>Home with Early Supported Discharge (ESD) – ongoing rehab at home</li>
            <li>Stroke rehab unit (SRU)</li>
            <li>Care/nursing home</li>
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}

