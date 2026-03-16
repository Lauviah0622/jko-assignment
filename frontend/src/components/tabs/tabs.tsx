import cx from "clsx";
import styles from "./tabs.module.css";

type TabsProps<T extends string> = {
  current: T;
  tabs: Array<{
    title: string;
    key: T;
  }>;
  onClick: (v: T) => void;
};

export const Tabs = <T extends string,>({ current, tabs, onClick }: TabsProps<T>) => {
  return (
    <div className="flex bg-bg-light ">
      {tabs.map((t) => {
        return (
          <div
            key={t.key}
            className={cx(
              'text-sm text-font-primary flex-1/3 flex justify-center',
              current === t.key && 'font-bold text-[16px]',
              styles.tab,
              current === t.key && styles.current,
            )}
            onClick={() => onClick(t.key)}
          >
            <div className={cx('py-2.5')}>{t.title}</div>
          </div>
        );
      })}
    </div>
  );
};
