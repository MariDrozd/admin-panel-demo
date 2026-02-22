import { SettingOutlined, ApiOutlined } from '@ant-design/icons';
import type { AntdIconProps } from '@ant-design/icons/lib/components/AntdIcon';

type FirstLevelMenuId = 'state' | 'settings';

type SecondLevelMenuItem = {
  id: string;
  label: string;
  path: string;
};

type FirstLevelMenuItem = {
  id: FirstLevelMenuId;
  label: string;
  basePath: string;
  icon: React.ForwardRefExoticComponent<
    Omit<AntdIconProps, 'ref'> & React.RefAttributes<HTMLSpanElement>
  >;
  children: SecondLevelMenuItem[];
};

export const ADMIN_MENU: FirstLevelMenuItem[] = [
  {
    id: 'state',
    label: 'State',
    basePath: '/state',
    icon: ApiOutlined,
    children: [
      {
        id: 'announcement',
        label: 'Announcement',
        path: '/state/announcement',
      },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    basePath: '/settings',
    icon: SettingOutlined,
    children: [
      {
        id: 'server-state',
        label: 'Server state',
        path: '/settings/server-state',
      },
      {
        id: 'test-settings',
        label: 'Test settings',
        path: '/settings/test-settings',
      },
    ],
  },
];
