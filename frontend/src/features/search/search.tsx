import SearchIcon from '#/assets/search.svg?react';
import { Input } from '#/components/input';


// Example usage in consuming component:
// <BottomSheet isOpen={isOpen} onClose={onCancel} title="Search">
//   <SearchField value={value} onChange={onChange} onCancel={onCancel} onSubmit={() => {}} />
// </BottomSheet>

export const SearchButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <div className="h-[34px] w-[34px] flex items-center justify-center bg-bg-dark rounded-full">
      <SearchIcon />
    </div>
  );
};

type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
};

export const SearchField = ({
  value,
  onChange,
  onCancel,
  onSubmit
}: SearchFieldProps) => {
  return (
    <div className="flex h-10 items-stretch gap-3">
      <div className="rounded-full  bg-bg-grey grow flex">
        <div className="flex items-center px-3 py-2.5 justify-center bg-bg-dark rounded-full">
          <SearchIcon />
        </div>

        <Input
          className="grow"
          value={value}
          onInput={(e) => {
            onChange?.(e.currentTarget.value);
          }}
          onSubmit={onSubmit}
        />
      </div>
      <div className="flex items-center" onClick={onCancel}>
        <div className="text-blue-400">取消</div>
      </div>
    </div>
  );
};
