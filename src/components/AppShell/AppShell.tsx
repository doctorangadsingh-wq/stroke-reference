import type { ReactNode } from "react";
import { BottomNav, type BottomNavTab } from "@/components/BottomNav/BottomNav";
import styles from "./AppShell.module.css";

export function AppShell({
  children,
  activeTab,
}: {
  children: ReactNode;
  activeTab: BottomNavTab;
}) {
  return (
    <div className={styles.shell}>
      <main className={styles.main}>{children}</main>
      <BottomNav activeTab={activeTab} />
    </div>
  );
}

