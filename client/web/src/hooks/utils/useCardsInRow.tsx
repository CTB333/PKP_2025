import { useEffect, useState } from "react";
import { useComponentResize } from "./";
import { toString } from "../../utility";

type UseCardsInRowProps<T> = {
  cardWidth: number;
  data: T[];
};

export const useCardsInRow = <T,>({
  cardWidth,
  data,
}: UseCardsInRowProps<T>) => {
  const [parentRef, parentDims] = useComponentResize();
  const [cardsPerRow, setCardsPerRow] = useState(0);
  const [rows, setRows] = useState<T[][]>([]);

  useEffect(() => {
    if (parentDims.width === 0 || data.length === 0) return;
    calculateCardsInRow();
  }, [parentDims.width, toString(data), cardWidth]);

  const calculateCardsInRow = () => {
    const rowWidth = parentDims.width;

    const cardsPerRow = Math.floor(rowWidth / cardWidth);
    const chunked = chunkArray(data, cardsPerRow);

    setCardsPerRow(cardsPerRow);
    setRows(chunked);
  };

  const chunkArray = (arr: T[], chunkSize: number) => {
    const chunked: T[][] = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      const chunk = arr.slice(i, i + chunkSize);
      chunked.push(chunk);
    }
    return chunked;
  };

  return {
    parentRef,
    cardsPerRow,
    rows,
  };
};
