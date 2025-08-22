import { create } from "zustand";

type HomeStepStoreState = {
  step: number;
};

type HomeStepStore = HomeStepStoreState & {
  setStep: (v: number) => void;
};

export const useHomeStepStore = create<HomeStepStore>()((set, get) => ({
  step: 0,
  setStep: (v) => set({ step: v }),
}));
