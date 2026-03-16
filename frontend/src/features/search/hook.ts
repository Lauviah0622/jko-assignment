import { useNavigate, useSearch } from "@tanstack/react-router";
import { useCallback, useState } from "react";

export const useSearchField = () => {
  const [isOpen, setIsOpen] = useState(false);


  const navigate = useNavigate();


  const onSearchChange = useCallback(
    (value: string) => {
      navigate({
        // from: '.',
        to: '.',
        search: (prev) => ({ ...prev, s: value }),
      });
    },
    [navigate],
  );

  const search = useSearch({ from: '/donate', select: (t) => t.s });


  return {
    setIsOpen,
    search,
    onChange: onSearchChange,
    isOpen,
  };
};
