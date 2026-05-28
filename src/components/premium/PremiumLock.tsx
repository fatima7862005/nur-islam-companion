import type { ReactNode } from "react";

interface Props {
  isPremium?: boolean;
  title?: string;
  description?: string;
  children: ReactNode;
}

export function PremiumLock({ children }: Props) {
  return <>{children}</>;
}
