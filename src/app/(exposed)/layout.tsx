import type { ReactNode } from 'react';

interface ExposedLayoutProps {
  children: ReactNode;
}

export default function ExposedLayout({ children }: ExposedLayoutProps) {
  return <>{children}</>;
}
