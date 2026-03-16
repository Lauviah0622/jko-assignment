import SearchIcon from '#/assets/search.svg?react';
import { Input } from '#/components/input';
import clsx from 'clsx';
import { useEffect, useRef } from 'react';
import styles from './search.module.css';

export const SearchButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <div onClick={onClick}>
      <div className="h-[34px] w-[34px] flex items-center justify-center bg-bg-dark rounded-full cursor-pointer">
        <SearchIcon />
      </div>
    </div>
  );
};

type SearchFieldProps = {
  search: string;
  onChange: (value: string) => void;
  onCancel: () => void;
  onSubmit: (value: string) => void;
  isOpen: boolean;
  searchKey?: string
};

export const SEARCH_FIELD_KEY = 's';

export const SearchField = ({
  search,
  onChange,
  onCancel,
  onSubmit,
  isOpen,
}: SearchFieldProps) => {
  // eslint-disable-next-line react-hooks/preserve-manual-memoization
  // const debouncedOnChange = useMemo(() => debounce(onChange, 300), []);
  const ref = useRef<HTMLInputElement>(null);
  const isOpenRef = useRef(false);
  useEffect(() => {
    if (isOpenRef.current === false && isOpen && ref.current) {
      ref.current.focus();
    }

    isOpenRef.current = isOpen;
  }, [isOpen]);


  return (
    <div
      className={clsx('bg-bg-light', styles.container, isOpen && styles.open)}
    >
      <div className="flex h-10 items-stretch gap-3 m-3">
        <div className="rounded-full  bg-bg-grey grow flex">
          <div className="flex items-center px-3 py-2.5 justify-center bg-bg-dark rounded-full">
            <SearchIcon />
          </div>
          <form
            className="contents"
            onSubmit={(v) => {
              v.preventDefault();
              onSubmit(ref.current?.value ?? '');
            }}
          >
            <Input
              ref={ref}
              className="grow"
              value={search}
              onInput={(e) => {
                onChange(e.currentTarget.value.replaceAll('"', ''));
              }}
            />
          </form>
        </div>
        <div className="flex items-center cursor-pointer" onClick={onCancel}>
          <div className="text-blue-400">取消</div>
        </div>
      </div>
    </div>
  );
};
