import BackIcon from '#/assets/back.svg?react'

export const Header = ({
  title,
  onBack,
}: {
  title: string;
  onBack?: () => void;
}) => {
  return (
    <div className="grid grid-cols-3 justify-between text-font-reverse bg-primary h-11 items-center text-[17px] font-bold shrink-0">
      <div className="w-7.5 px-1.5">{onBack && <BackIcon />}</div>
      <div className='text-center'>{title}</div>
      <div></div>
    </div>
  );
};
