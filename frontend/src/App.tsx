import { useState } from 'react';
import { SearchButton, SearchField } from '#/features/search/search';
import { Loading } from '#/components/loading';
import { BottomSheet, useBottomSheet } from '#/components/bottomSheet';
import { Item } from './features/Item';
import { Tabs } from './components/tabs/tabs';
import { Header } from './components/header/header';

function App() {
  const props = useBottomSheet()
  const [count, setCount] = useState(0);
  const [v, setV] = useState("charity")

  return (
    <>
      <Header title='12332' onBack={() => {}}/>
      <Tabs
        current={v}
        onClick={setV}
        tabs={[
          {
            title: '公益團體',
            key: 'charity',
          },
          {
            title: '捐款專案',
            key: 'donate',
          },
          {
            title: '義賣商品',
            key: 'sale',
          },
        ]}
      />
      123123123
      <Item />
      <BottomSheet {...props} title="123123">
        12313
      </BottomSheet>
      {/* <SearchButton /> */}
      <button
        onClick={() => {
          props.onOpen();
        }}
      >
        123123
      </button>
      <div className="bg-bg-light">{/* <SearchField /> */}</div>
      <Loading />
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
