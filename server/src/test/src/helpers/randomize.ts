import { AllServiceTypes } from "../../../interfaces/serviceTypes";
import Rand from "../../../utils/RandBetween";

export const getRandomIndexInArray = <T>(arr: T[]) =>
  arr[Rand.between(0, arr.length - 1)];

export const getRandomIndexInArrayNotLast = <T>(arr: T[], last: number[]) =>
  arr[Rand.betweenNotLast([0, arr.length - 1], last)];

export const createUniqueStringArray = (len: number, cb: () => string) => [
  ...new Set(Array(len).fill(1).map(cb)),
];

export const getRandomCategories = (
  min = 0,
  max = AllServiceTypes.length - 1
) =>
  createUniqueStringArray(Rand.between(min, max), () =>
    getRandomIndexInArray(AllServiceTypes)
  );
