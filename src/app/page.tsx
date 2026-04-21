import Link from "next/link";
import Image from "next/image";
import { AppShell } from "@/components/AppShell/AppShell";
import { Card } from "@/components/Card/Card";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import styles from "./page.module.css";

const tiles = [
  { href: "/classification", title: "Classification & Diagnostics", desc: "Bamford, quick definitions, first-pass approach." },
  { href: "/acute/ischaemic", title: "Acute Management", desc: "Ischaemic vs haemorrhagic acute steps." },
  { href: "/workup", title: "Post-Stroke Workup", desc: "Core tests, young stroke panel, imaging." },
  { href: "/ward", title: "Ward Duties & Discharge", desc: "Common jobs, family updates, destinations." },
  { href: "/consents", title: "Procedural Consent Guides", desc: "PEG + NGT consent structure and prep." },
];

export default function HomePage() {
  return (
    <AppShell activeTab="home">
      <div className={styles.header}>
        <div className={styles.banner}>
          <Image
            src="/images/title-banner.png"
            alt="Stroke Medicine Reference Tool"
            fill
            sizes="(max-width: 560px) 100vw, 560px"
            className={styles.bannerImg}
            priority
          />
        </div>
        <h1 className={styles.title}>Stroke Medicine Reference Tool</h1>
      </div>

      <SectionHeader title="Sections" />
      <div className={styles.grid}>
        {tiles.map((t) => (
          <Link key={t.href} href={t.href} className={styles.tileLink}>
            <Card>
              <div className={styles.tileTitle}>{t.title}</div>
              <div className={styles.tileDesc}>{t.desc}</div>
            </Card>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}

