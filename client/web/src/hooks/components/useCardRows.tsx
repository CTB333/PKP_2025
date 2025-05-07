import { useCardsInRow } from "..";
import { CONSTANTS } from "../../constants";

const SPACING = CONSTANTS.spacingDefault * 4;
const WIDTH = CONSTANTS.card.width + SPACING;

type UseCardRowsProps<T> = {
  data: T[];
};

export const useCardRows = <T,>({ data }: UseCardRowsProps<T>) => {
  const { parentRef, rows } = useCardsInRow<T>({
    cardWidth: WIDTH,
    data,
  });
  return {
    parentRef,
    rows,
  };
};
