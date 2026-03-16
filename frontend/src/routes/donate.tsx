import {
  Outlet,
  createRoute,
  useNavigate,
  useLocation,
  useSearch,
} from '@tanstack/react-router';
import { zodValidator } from '@tanstack/zod-adapter';

import { Tabs } from '#/components/tabs';
import { Header } from '#/components/header';
import { SearchButton, SearchField, useSearchField } from '#/features/search';
import { Categories } from '#/features/categories';
import { Charities } from '#/features/charities';
import { rootRoute } from './root';
import z from 'zod';

const donateSearchSchema = z.object({
  c: z.string().optional(),
  s: z.string().optional(),
});

export const donateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'donate',
  validateSearch: zodValidator(donateSearchSchema),
  component: function Donate() {
    const { pathname } = useLocation();
    const navigate = useNavigate();

    const { isOpen, onChange, search, setIsOpen } = useSearchField();

    const current = pathname.replace('/donate/', '').split('/')[0];

    return (
      <>
        <Header title="所有捐款項目" onBack={() => {}} />
        <SearchField
          isOpen={isOpen}
          onChange={onChange}
          search={search ?? ''}
          onCancel={() => {
            setIsOpen(false);
          }}
          onSubmit={() => {
            setIsOpen(false);
          }}
        />
        <Tabs
          current={current}
          onClick={(tab) => {
            navigate({
              to: '/donate/' + tab,
            });
          }}
          tabs={[
            {
              title: '公益團體',
              key: 'charity',
            },
            {
              title: '捐款專案',
              key: 'project',
            },
            {
              title: '義賣商品',
              key: 'sale',
            },
          ]}
        />
        {!isOpen && (
          <>
            <div className="flex flex-col flex-1">
              <div className="px-4 py-3 flex justify-between">
                <Categories />
                <SearchButton
                  onClick={() => {
                    setIsOpen(true);
                  }}
                />
              </div>
              <Outlet />
            </div>
          </>
        )}
      </>
    );
  },
});

export const charityRoute = createRoute({
  getParentRoute: () => donateRoute,
  path: 'charity',
  validateSearch: zodValidator(donateSearchSchema),
  component: function Charity() {
    const { search } = useSearchField();
    const category = useSearch({ from: '/donate', select: (t) => t.c });

    return <Charities search={search} category={category} />;
  },
});

export const projectRoute = createRoute({
  getParentRoute: () => donateRoute,
  path: 'project',
  validateSearch: zodValidator(donateSearchSchema),
  component: function Charity() {
    const { search } = useSearchField();
    const category = useSearch({ from: '/donate', select: (t) => t.c });

    return <Charities search={search} category={category} />;
  },
});


export const saleRoute = createRoute({
  getParentRoute: () => donateRoute,
  path: 'sale',
  validateSearch: zodValidator(donateSearchSchema),
  component: function Charity() {
    const { search } = useSearchField();
    const category = useSearch({ from: '/donate', select: (t) => t.c });

    return <Charities search={search} category={category} />;
  },
});
