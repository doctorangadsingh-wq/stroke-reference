import Link from "next/link";
import styles from "./BottomNav.module.css";

export type BottomNavTab = "home" | "classification" | "acute" | "workup" | "ward" | "consents";

const tabs: Array<{
  key: BottomNavTab;
  href: string;
  label: string;
  short: string;
}> = [
  { key: "home", href: "/", label: "Home", short: "Home" },
  { key: "classification", href: "/classification", label: "Classification", short: "Class" },
  { key: "acute", href: "/acute/ischaemic", label: "Acute", short: "Acute" },
  { key: "workup", href: "/workup", label: "Workup", short: "Workup" },
  { key: "ward", href: "/ward", label: "Ward", short: "Ward" },
  { key: "consents", href: "/consents", label: "Consents", short: "Consent" },
];

function Dot({ active }: { active: boolean }) {
  return <span className={active ? styles.dotActive : styles.dot} aria-hidden="true" />;
}

export function BottomNav({ activeTab }: { activeTab: BottomNavTab }) {
  return (
    <nav className={styles.nav} aria-label="Primary">
      <div className={styles.row}>
        {tabs.map((t) => {
          const active = t.key === activeTab;
          return (
            <Link
              key={t.key}
              href={t.href}
              className={active ? styles.tabActive : styles.tab}
              aria-current={active ? "page" : undefined}
            >
              <Dot active={active} />
              <span className={styles.label} title={t.label}>
                {t.short}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

