import { createBrowserRouter, Navigate } from 'react-router';
import { AdminShell } from '../layout/AdminShell';
import { ServerStatePage } from '@/pages/server-state-page';
import { TestPage } from '@/pages/test-page';

export const router = createBrowserRouter([
  {
    Component: AdminShell,
    children: [
      {
        path: '/',
        Component: TestPage,
      },
      {
        path: 'state',
        children: [
          {
            index: true,
            Component: () => <Navigate to="announcement" replace />,
          },
          {
            path: 'announcement',
            Component: ServerStatePage,
          },
        ],
      },
      {
        path: 'settings',
        children: [
          {
            index: true,
            Component: () => <Navigate to="server-state" replace />,
          },
          {
            path: 'server-state',
            Component: TestPage,
          },
          {
            path: 'test-settings',
            Component: TestPage,
          },
        ],
      },
    ],
  },
]);
