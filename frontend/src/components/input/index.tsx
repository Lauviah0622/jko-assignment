import type { ComponentProps } from "react";
import clsx from "clsx";
import styles from './input.module.css';

export const Input = ((props: ComponentProps<'input'>) => {
  return <input {...props} className={clsx(styles.input, props.className)} />;
});
