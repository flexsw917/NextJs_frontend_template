'use client';

import type { ReactNode } from 'react';
import type { Key } from 'react-aria-components';
import { Key01, Mail01, User01 } from '@untitledui/icons';
import { usePathname, useRouter } from 'next/navigation';

import { Tab, TabList, Tabs } from '@/components/application/tabs/tabs';
import { Breadcrumb } from '@/components/base/breadcrumb';
import { PageContent, PageHeader, PageWrapper } from '@/components/layouts';
import { useBreakpoint } from '@/hooks/use-breakpoint';

const tabItems = [
  { id: 'profile', label: 'Profile', icon: User01 },
  { id: 'email', label: 'Email', icon: Mail01 },
  { id: 'security', label: 'Security', icon: Key01 },
];

interface SettingsLayoutProps {
  children: ReactNode;
}

export default function SettingsLayout({ children }: SettingsLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isDesktop = useBreakpoint('lg');

  const currentTab = pathname.split('/').pop() || 'profile';

  const handleSelectionChange = (key: Key) => {
    router.push(`/settings/${key}`);
  };

  return (
    <PageWrapper className="">
      <PageHeader>
        <Breadcrumb items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Settings' }]} />
      </PageHeader>

      <PageContent className="">
        <div className="mb-8 flex flex-col gap-0.5 lg:gap-1">
          <h1 className="text-xl font-semibold text-primary lg:text-display-xs">Settings</h1>
          <p className="text-md text-tertiary">Manage your account settings and preferences.</p>
        </div>

        <Tabs
          orientation={isDesktop ? 'vertical' : 'horizontal'}
          selectedKey={currentTab}
          onSelectionChange={handleSelectionChange}
          className="flex flex-col gap-6 lg:flex-row lg:gap-12"
        >
          <aside className="shrink-0 lg:w-48">
            <TabList items={tabItems} type={isDesktop ? 'line' : 'underline'} size="md">
              {(item) => (
                <Tab key={item.id} id={item.id} icon={item.icon}>
                  <item.icon className="size-5" />
                  {item.label}
                </Tab>
              )}
            </TabList>
          </aside>
          <main className="flex-1">{children}</main>
        </Tabs>
      </PageContent>
    </PageWrapper>
  );
}
