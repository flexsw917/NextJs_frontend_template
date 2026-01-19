'use client';

import { Button as AriaButton } from 'react-aria-components';
import { LogOut01, Settings01 } from '@untitledui/icons';

import { useLogoutMutation } from '@/modules/auth';

import { Avatar } from '@/components/base/avatar/avatar';
import { Dropdown } from '@/components/base/dropdown/dropdown';
import { useAuth } from '@/contexts/auth-context';
import { cx } from '@/utils/cx';

export const UserAvatarDropdown = () => {
  const { user } = useAuth();
  const { mutate: logout, isPending: isLoggingOut } = useLogoutMutation();

  const getInitials = (fullName: string) => {
    return fullName
      .split(' ')
      .map((name) => name[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (!user) {
    return null;
  }

  return (
    <Dropdown.Root>
      <AriaButton
        className={({ isPressed, isFocused }) =>
          cx(
            'group relative inline-flex rounded-full',
            (isPressed || isFocused) && 'outline-2 outline-offset-2 outline-focus-ring',
          )
        }
      >
        <Avatar
          size="sm"
          src={null}
          alt={user.fullName}
          initials={getInitials(user.fullName)}
          verified={user.emailVerified}
        />
      </AriaButton>

      <Dropdown.Popover>
        <Dropdown.Menu>
          <Dropdown.Item key="settings" label="Settings" icon={Settings01} href="/settings" />
          <Dropdown.Separator />
          <Dropdown.Item
            key="logout"
            label="Logout"
            icon={LogOut01}
            isDisabled={isLoggingOut}
            onClick={() => logout()}
          />
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown.Root>
  );
};
