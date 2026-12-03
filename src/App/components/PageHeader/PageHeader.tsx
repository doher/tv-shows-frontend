import { memo, type ReactNode } from "react";

import { Brand } from "./Brand/Brand";
import { Horizon } from "./Horizon/Horizon";

import styles from "./PageHeader.module.css";

export interface PageHeaderProps {
  actions?: ReactNode;
  children?: ReactNode;
}

export const PageHeader = memo(({ actions, children }: PageHeaderProps) => (
  <header className={styles.hero}>
    <Horizon />
    <div className={styles.toolbar}>
      <Brand />
      {actions}
    </div>
    {children}
  </header>
));
