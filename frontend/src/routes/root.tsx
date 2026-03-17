import {
  Link,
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
        <Header title="首頁喔 ☺️" onBack={() => {}} />
        <div className="flex items-center justify-center h-full flex-col gap-5">
          <Link to="/donate/charity">click to Charity</Link>

          <a
            href="https://github.com/Lauviah0622/jko-assignment"
            target="_blank"
          >
            click to repo
          </a>
        </div>
      </>
    );
  },
});
