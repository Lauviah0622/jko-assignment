import { useCharities, type CharityItem } from './api';
import { InfiniteScroll } from '#/components/infiniteScroll';
import notFoundImg from '#/assets/not-found.png';

type Charity = {
  key: string;
  name: string;
  avatar: string;
  summary: string;
};

const EmptyIndicator = () => {
  return (
    <div className="flex flex-col justify-center items-center mt-[60px] text-center">
      <div>
        <img src={notFoundImg} alt="not found" className="w-[144px] mb-3" />
        <div className="text-[20px] font-bold">查無相關資料</div>
        <div className="text-[14px] text-[#00000080] mt-1">請調整關鍵字再重新搜尋</div>
      </div>
    </div>
  );
};

const Terminator = () => {
  return (
    <div className="flex w-full  items-center gap-2">
      <div className="grow border-[0.5px] border-[#00000044] "></div>
      <div className=" text-[13px] text-[#00000044]">愛心沒有底線</div>
      <div className="grow border-[0.5px] border-[#00000044]"></div>
    </div>
  );
};

export const Item = (props: Charity) => {
  return (
    <article className="flex gap-3 items-start bg-white  rounded-xl p-3">
      <img
        className="shrink-0 w-[56px] h-14 rounded-lg object-cover bg-slate-100"
        src={props.avatar}
        alt={`${props.name} logo`}
      />
      <div className="flex flex-col gap-1 min-w-0  w-full ">
        <div className="text-md font-bold  text-slate-900 truncate">
          {props.name}
        </div>
        <div className="text-sm text-slate-500 leading-snug  min-w-0 truncate">
          {props.summary}
        </div>
      </div>
    </article>
  );
};

export const Charities = ({
  category,
  search,
}: {
  category?: string;
  search?: string;
}) => {
  const {
    data,
    error,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    isPending,
  } = useCharities({ type: category, search });

  const items = data
    ? data.pages.filter((d) => !!d).flatMap((d) => d.data)
    : [];

  return (
    <InfiniteScroll
      isFetchingNextPage={isFetchingNextPage}
      fetchNextPage={fetchNextPage}
      hasNextPage={hasNextPage}
      isPending={isPending}
      items={items}
      errorMessage={error?.message}
      terminator={<Terminator />}
      emptyIndicator={<EmptyIndicator />}
      renderComp={(props: CharityItem) => (
        <Item
          name={props.name}
          avatar={props.avatar}
          summary={props.desc}
          key={props.name}
        />
      )}
    />
  );
};
