import { AppShell } from "@/components/AppShell/AppShell";
import { Badge } from "@/components/Badge/Badge";
import { Card } from "@/components/Card/Card";
import { ImagePlaceholder } from "@/components/ImagePlaceholder/ImagePlaceholder";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import styles from "./styles.module.css";

export default function WorkupPage() {
  return (
    <AppShell activeTab="workup">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Post-Stroke Workup</h1>
      </div>

      <ImagePlaceholder title="Bloodwork" src="/images/bloodwork.jpg" showHeader={false} />

      <SectionHeader title="Ischaemic stroke" />
      <div className={styles.stack}>
        <Card>
          <div className={styles.cardTitle}>Core workup</div>
          <ul className={styles.ul}>
            <li>Carotid doppler: ICA stenosis → CEA</li>
            <li>Echo: vegetations, structural heart disease</li>
            <li>72 hr holter: AF</li>
          </ul>
        </Card>

        <Card>
          <div className={styles.cardTitle}>Young stroke bloods</div>
          <div className={styles.cardBody}>
            ANA, ANCA, Complement C3/C4, dsDNA, ENA, cardiolipin antibodies, β2 glycoprotein, lupus anticoagulant, HIV, Hep B/C, syphilis screen.
          </div>
          <div className={styles.note}>
            <Badge variant="timeframe">Add-on</Badge> Bubble echo for PFO.
          </div>
          <div className={styles.note}>
            Particularly in young strokes with HTN: renal artery doppler.
          </div>
        </Card>
      </div>

      <SectionHeader title="Haemorrhagic stroke" />
      <div className={styles.stack}>
        <Card>
          <div className={styles.cardTitle}>Imaging</div>
          <ul className={styles.ul}>
            <li>MRI head: CAA</li>
            <li>CTA/MRA: vascular malformations</li>
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}

