
import { useEffect, useRef, type ReactNode } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Loading } from '#/components/loading';

export const InfiniteScroll = <T,>({
  hasNextPage,
  items,
  isFetchingNextPage,
  fetchNextPage,
  errorMessage,
  isPending,
  renderComp,
  terminator,
  emptyIndicator
}: {
  hasNextPage: boolean;
  items: T[];
  isFetchingNextPage: boolean;
  errorMessage?: string;
  isPending: boolean;
  fetchNextPage: () => void;
  renderComp: (props: T) => ReactNode;
  terminator?: ReactNode;
  emptyIndicator?: ReactNode;
}) => {
  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: hasNextPage ? items.length + 1 : items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 90,
    overscan: 5,
  });

  useEffect(() => {
    const [lastItem] = [...rowVirtualizer.getVirtualItems()].reverse();

    if (!lastItem) {
      return;
    }

    if (
      lastItem.index >= items.length - 1 &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      fetchNextPage();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    hasNextPage,
    fetchNextPage,
    items.length,
    isFetchingNextPage,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    rowVirtualizer.getVirtualItems(),
  ]);

  if (isPending) {
    return (
      <div className="grow flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  if (errorMessage) {
    <div className="grow flex items-center justify-center">
      <span>Error: {errorMessage}</span>;
    </div>;
  }

  if (!hasNextPage && !isPending && !isFetchingNextPage && items.length < 1) {
    return emptyIndicator;
  }

  return (
    <div
      ref={parentRef}
      className="px-4 min-h-0 w-full grow scroll hide-scrollbar pb-3 overflow-auto"
      style={{
        height: `500px`,
      }}
    >
      <div
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative',
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const isLoaderRow = virtualRow.index > items.length - 1;
          const item = items[virtualRow.index];

          return (
            <div
              key={virtualRow.index}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: `${virtualRow.size}px`,
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              {isLoaderRow && <Loading />}
              {item && renderComp(item)}
            </div>
          );
        })}
      </div>
      {!hasNextPage && terminator}
    </div>
  );
};
