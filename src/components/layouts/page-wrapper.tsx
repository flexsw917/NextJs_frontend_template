import type { FC, PropsWithChildren } from 'react';

import { cx } from '@/utils/cx';

interface PageWrapperProps extends PropsWithChildren {
  className?: string;
}

export const PageWrapper: FC<PageWrapperProps> = ({ children, className }) => {
  return (
    <div className={cx('mx-auto flex h-full max-w-container flex-col px-6', className)}>
      {children}
    </div>
  );
};
