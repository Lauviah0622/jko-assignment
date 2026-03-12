import { useCallback, useState } from "react";

export const useSearch = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState('');

  const onFieldChange = useCallback((value: string) => {
    setValue(value);
  }, []);

  const onButtonClick = useCallback(() => {
    setIsOpen(true);
  }, []);

  const onCancel = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    onClick: onButtonClick,
    value,
    onChange: onFieldChange,
    onCancel,
    isOpen,
  };
};
