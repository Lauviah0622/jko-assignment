import { useState } from "react";

export const useBottomSheet = () => {
  const [isOpen, setIsOpen] = useState(false);

  return {
    isOpen, onOpen: () => {
      setIsOpen(true);
    }, onClose: () => {
      setIsOpen(false)
    }

  }
}