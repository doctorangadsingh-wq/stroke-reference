import Link from "next/link";
import { AppShell } from "@/components/AppShell/AppShell";
import { Badge } from "@/components/Badge/Badge";
import { Card } from "@/components/Card/Card";
import { Callout } from "@/components/Callout/Callout";
import { ImagePlaceholder } from "@/components/ImagePlaceholder/ImagePlaceholder";
import styles from "../styles.module.css";

export default function AcuteHaemorrhagicPage() {
  return (
    <AppShell activeTab="acute">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Acute Management</h1>
        <p className={styles.subtitle}>
          Haemorrhagic stroke: immediate anticoagulant hold + BP control.{" "}
          <Link className={styles.inlineLink} href="/acute/ischaemic">
            Switch to ischaemic
          </Link>
          .
        </p>
      </div>

      <ImagePlaceholder title="Haemorrhagic stroke image" src="/images/haemstroke.jpg" showHeader={false} />
      <div className={styles.stack}>
        <Callout title="Critical" variant="danger">
          <div className={styles.rowBadges}>
            <Badge variant="critical">Stop anticoagulants</Badge>
          </div>
        </Callout>

        <Card>
          <div className={styles.cardTitle}>BP management</div>
          <div className={styles.cardBody}>
            Aim for <Badge variant="timeframe">&lt;140/90</Badge>. Reduce BP steadily (avoid rapid drops).
          </div>
          <div className={styles.note}>
            Aim to reduce BP at a steady rate, not exceeding <Badge variant="timeframe">15mmHg per 15 mins</Badge>.
          </div>
        </Card>

        <Card>
          <div className={styles.cardTitle}>IV Labetalol</div>
          <div className={styles.cardBody}>Bolus:</div>
          <div className={styles.rowBadges}>
            <Badge variant="dose">10–20mg</Badge>
            <Badge variant="route">IV</Badge>
            <Badge variant="critical">STAT</Badge>
            <Badge variant="timeframe">repeatable</Badge>
          </div>
          <div className={styles.note}>
            If there’s rebound hypertension with boluses, consider a labetalol infusion.
          </div>
          <div className={styles.cardBody} style={{ marginTop: "12px" }}>
            Infusion:
          </div>
          <div className={styles.rowBadges}>
            <Badge variant="dose">1–4mg/min</Badge>
            <Badge variant="route">IV</Badge>
            <Badge variant="timeframe">(60–240mg/hr)</Badge>
          </div>
          <div className={styles.note}>Maximum dose is 300mg in 24 hours.</div>
        </Card>

        <Card>
          <div className={styles.cardTitle}>GTN</div>
          <div className={styles.cardBody}>Patch:</div>
          <div className={styles.rowBadges}>
            <Badge variant="dose">5mg</Badge>
            <Badge variant="route">patch</Badge>
          </div>
          <div className={styles.cardBody} style={{ marginTop: "12px" }}>
            Infusion:
          </div>
          <div className={styles.rowBadges}>
            <Badge variant="dose">0.6mg</Badge>
            <Badge variant="timeframe">10mls/hr</Badge>
          </div>
        </Card>

        <Callout title="Reminder" variant="info">
          BP lowering methods also apply in haemorrhagic stroke.
        </Callout>
      </div>
    </AppShell>
  );
}

