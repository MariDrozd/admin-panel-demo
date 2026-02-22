
import { ADMIN_MENU } from '@/shared/config';
import { Menu } from 'antd';
import type { MenuProps } from 'antd';
import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router';

type MenuItem = Required<MenuProps>['items'][number];

export const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedKeys = [location.pathname];

  const defaultOpenKeys = ADMIN_MENU.filter(
    (section) =>
      location.pathname === section.basePath ||
      location.pathname.startsWith(`${section.basePath}/`)
  ).map((section) => section.id);

  const handleClick: MenuProps['onClick'] = (info) => {
    navigate(info.key);
  };

  const menuItems: MenuItem[] = useMemo(() => {
    return ADMIN_MENU.map((item) => ({
      key: item.id,
      icon: item.icon ? <item.icon /> : undefined,
      label: item.label,
      onTitleClick: () => {
        navigate(item.basePath);
      },
      children: item.children.map((link) => ({
        key: link.path,
        label: link.label,
      })),
    }));
  }, [navigate]);

  return (
    <Menu
      style={{ width: '100%' }}
      mode="inline"
      selectedKeys={selectedKeys}
      defaultOpenKeys={defaultOpenKeys}
      onClick={handleClick}
      items={menuItems}
    />
  );
};
