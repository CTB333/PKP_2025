import { useLayoutEffect, useRef, useState } from "react";

type ComponentDimensions = {
  width: number;
  height: number;
};

export const useComponentResize = (): [
  React.MutableRefObject<HTMLDivElement | null>,
  ComponentDimensions
] => {
  const elementRef = useRef<HTMLDivElement | null>(null);

  const [dims, setDims] = useState<ComponentDimensions>({
    width: 0,
    height: 0,
  });

  useLayoutEffect(() => {
    window.addEventListener("resize", updateDims);
    updateDims();
    return () => window.removeEventListener("resize", updateDims);
  }, []);

  const updateDims = () => {
    if (!elementRef.current) return;
    setDims({
      width: elementRef.current.clientWidth,
      height: elementRef.current.clientHeight,
    });
  };

  return [elementRef, dims];
};
