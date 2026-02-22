import { useTheme } from '@/shared/theme';
import { Switch } from 'antd';
import type { SwitchProps } from 'antd';
import { MoonOutlined, SunOutlined } from '@ant-design/icons';

export const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();

  const stylesFn: SwitchProps['styles'] = () => {
    if (theme === 'light') {
      return {
        root: {
          backgroundColor: '#b5aeae',
        },
      } satisfies SwitchProps['styles'];
    }
    return {
      root: {
        backgroundColor: '#0d0c0c',
        boxShadow: '0px 0px 3px #ffffff',
      },
    };
  };

  return (
    <div className="flex gap-1 items-center">
      <SunOutlined />
      <Switch
        checked={theme === 'dark'}
        onChange={(checked) => setTheme(checked ? 'dark' : 'light')}
        checkedChildren="dark"
        unCheckedChildren="light"
        styles={stylesFn}
      />
      <MoonOutlined />
    </div>
  );
};
