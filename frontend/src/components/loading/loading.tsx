import LoadingIcon from '#/assets/loading.svg?react'
import style from "./loading.module.css";

export const Loading = () => {
  return (
    <div>
      <LoadingIcon className={style.loader}/>
    </div>
  );
}