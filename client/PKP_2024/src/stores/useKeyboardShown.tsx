import {create} from 'zustand';

type KeyboardStoreState = {
  isShown: boolean;
};

type KeyboardStore = KeyboardStoreState & {
  showKeyboard: () => void;
  hideKeyboard: () => void;
};

export const useKeyboardStore = create<KeyboardStore>()(set => ({
  isShown: false,

  showKeyboard: () => set(state => ({isShown: true})),
  hideKeyboard: () => set(state => ({isShown: false})),
}));
