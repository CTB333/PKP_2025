import { useState } from "react";

export const useIsOpen = (
  initial: boolean = false
): [
  boolean,
  {
    open: () => void;
    close: () => void;
    toggle: () => void;
    set: (value: boolean) => void;
  }
] => {
  const [isOpen, setIsOpen] = useState(initial);

  const open = () => setIsOpen(true);

  const close = () => setIsOpen(false);

  const toggle = () => setIsOpen((prev) => !prev);

  const set = (value: boolean) => setIsOpen(value);

  return [isOpen, { open, close, toggle, set }];
};
