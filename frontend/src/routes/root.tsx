import {
  Outlet,
  createRootRoute,
  createRoute,
} from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { Header } from '#/components/header/header';

const isDev = import.meta.env.DEV;

export const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      {isDev && <TanStackRouterDevtools />}
    </>
  ),
});

export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: function App() {
    return (
      <>
        <Header title="12332" onBack={() => {}} />
      </>
    );
  },
});
