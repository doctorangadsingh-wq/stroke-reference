import Link from "next/link";
import { AppShell } from "@/components/AppShell/AppShell";
import { Badge } from "@/components/Badge/Badge";
import { Card } from "@/components/Card/Card";
import { ImagePlaceholder } from "@/components/ImagePlaceholder/ImagePlaceholder";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import styles from "../subpage.module.css";

export default function PegConsentPage() {
  return (
    <AppShell activeTab="consents">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>PEG Consent</h1>
        <Link className={styles.backLink} href="/consents">
          Back to Consents
        </Link>
      </div>

      <ImagePlaceholder title="PEG image" src="/images/peg2.png" showHeader={false} />

      <SectionHeader title="Description" />
      <div className={styles.stack}>
        <Card>
          <ul className={styles.ul}>
            <li>Feeding tube placed endoscopically by a gastroenterologist.</li>
            <li>
              OGD procedure: a flexible tube with camera guides entry; a light at the end is shone through the stomach area.
              If the light is seen from the outside, this helps confirm a safe position to proceed.
            </li>
            <li>Small slit in skin and tube is fed through the slit and stomach wall.</li>
            <li>An internal bumper sits inside the stomach to keep the tube in place.</li>
          </ul>
          <div className={styles.note}>
            Uses local anaesthesia and sedation. PEG can be removed if swallow improves.
          </div>
        </Card>
      </div>

      <SectionHeader title="Indications" />
      <div className={styles.stack}>
        <Card>
          <ul className={styles.ul}>
            <li>Enteral feeding route</li>
            <li>Route for nutrition and medications</li>
            <li>Avoidance of aspiration pneumonia</li>
            <li>Long-term option (compared with NG tube)</li>
          </ul>
        </Card>
      </div>

      <SectionHeader title="Risks / side effects" />
      <div className={styles.stack}>
        <Card>
          <ul className={styles.ul}>
            <li>Bleeding</li>
            <li>Infection (most commonly aspiration pneumonia)</li>
            <li>Perforation</li>
            <li>Reaction to / side effects of local anaesthesia</li>
            <li>Procedure failure</li>
          </ul>
        </Card>
      </div>

      <SectionHeader title="Preparation for procedure" />
      <div className={styles.stackBottom}>
        <Card>
          <ul className={styles.ul}>
            <li>Usually guided by Nutrition team.</li>
            <li>
              If <Badge variant="critical">INFARCT</Badge>: hold clopidogrel for 7 days prior, start aspirin 75mg OD until procedure.
            </li>
            <li>If indicated, patient can have prophylaxis LMWH but hold evening-before dose.</li>
            <li>
              Bloods 1–3 days prior: FBC, U+E, clotting (INR). Procedure delayed if acutely unwell.
            </li>
            <li>
              Consent: if patient lacks capacity, complete Best Interests / MCA documentation.
            </li>
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}

