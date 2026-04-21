import Link from "next/link";
import { AppShell } from "@/components/AppShell/AppShell";
import { Badge } from "@/components/Badge/Badge";
import { Card } from "@/components/Card/Card";
import { Callout } from "@/components/Callout/Callout";
import { ImagePlaceholder } from "@/components/ImagePlaceholder/ImagePlaceholder";
import { KeyValueRow } from "@/components/KeyValueRow/KeyValueRow";
import { StepList } from "@/components/StepList/StepList";
import styles from "../styles.module.css";

export default function AcuteIschaemicPage() {
  return (
    <AppShell activeTab="acute">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Acute Management</h1>
        <p className={styles.subtitle}>
          Ischaemic stroke quick actions, antiplatelets/DAPT, and anticoagulant restart timing.{" "}
          <Link className={styles.inlineLink} href="/acute/haemorrhagic">
            Switch to haemorrhagic
          </Link>
          .
        </p>
      </div>

      <ImagePlaceholder title="Management Flowchart" src="/images/bmj.jpg" />

      <div className={styles.stack}>
        <Card>
          <StepList
            steps={[
              { title: "Follow BMJ pathway", body: "Use local stroke pathway + eligibility checks for reperfusion therapies." },
              { title: "Thrombolysis", body: "Assess eligibility urgently." },
              { title: "Mechanical thrombectomy (MT)", body: "If eligible, arrange transfer per pathway." },
            ]}
          />
          <div className={styles.note}>
            <Badge variant="timeframe">Local note</Badge>{" "}
            In Derby: MT cases go to QMC and then come back to RDH almost immediately post-MT.
          </div>
        </Card>

        <Card>
          <div className={styles.rowBadges}>
            <Badge variant="dose">Aspirin 300mg</Badge>
            <Badge variant="route">PO/PR</Badge>
            <Badge variant="timeframe">14 days</Badge>
          </div>
          <div className={styles.cardBody}>Then continue:</div>
          <div className={styles.rowBadges}>
            <Badge variant="dose">Clopidogrel 75mg</Badge>
            <Badge variant="timeframe">OD lifelong</Badge>
          </div>
        </Card>

        <Card>
          <div className={styles.cardBody}>Load:</div>
          <div className={styles.rowBadges}>
            <Badge variant="dose">Aspirin 300mg</Badge>
            <Badge variant="dose">Clopidogrel 300mg</Badge>
            <Badge variant="critical">STAT</Badge>
          </div>
          <div className={styles.cardBody} style={{ marginTop: "12px" }}>
            Then DAPT for 21 days:
          </div>
          <div className={styles.rowBadges}>
            <Badge variant="dose">Aspirin 75mg</Badge>
            <Badge variant="timeframe">OD</Badge>
            <Badge variant="dose">Clopidogrel 75mg</Badge>
            <Badge variant="timeframe">OD</Badge>
            <Badge variant="timeframe">21 days</Badge>
          </div>
          <div className={styles.cardBody} style={{ marginTop: "12px" }}>
            Then continue:
          </div>
          <div className={styles.rowBadges}>
            <Badge variant="dose">Clopidogrel 75mg</Badge>
            <Badge variant="timeframe">OD lifelong</Badge>
          </div>
        </Card>

        <Card>
          <div className={styles.cardBody}>Typical timing (days) post-event:</div>
          <div className={styles.kv}>
            <KeyValueRow label="TIA" value={<Badge variant="timeframe">after 1 day</Badge>} />
            <KeyValueRow label="Minor stroke" value={<Badge variant="timeframe">after 3 days</Badge>} />
            <KeyValueRow label="Moderate stroke" value={<Badge variant="timeframe">after 6 days</Badge>} />
            <KeyValueRow label="Severe stroke" value={<Badge variant="timeframe">after 12–14 days</Badge>} />
          </div>
          <Callout title="Important" variant="info">
            Once DOAC is restarted, patients usually continue only DOAC (Aspirin/DAPT is stopped).
          </Callout>
          <Callout title="Haemorrhagic stroke + anticoagulation" variant="warning">
            Discuss with neuro-radiology + stroke MDT to balance bleeding risk vs clot prevention.
          </Callout>
        </Card>
      </div>
    </AppShell>
  );
}

