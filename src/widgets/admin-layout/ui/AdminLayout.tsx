import { Layout } from 'antd';
import type { ReactNode } from 'react';

interface AdminLayoutProps {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}

export const AdminLayout = ({
  header,
  sidebar,
  children,
}: AdminLayoutProps) => {
  const { Header, Content, Sider } = Layout;

  return (
    <>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ color: '#fff', display: 'flex', justifyContent: 'end'}}>{header}</Header>
        <Layout>
          <Sider
            width={200}
            collapsible={true}
            collapsedWidth={80}
            style={{ minHeight: '100%' }}
          >
            {sidebar}
          </Sider>
          <Content>{children}</Content>
        </Layout>
      </Layout>
    </>
  );
};
