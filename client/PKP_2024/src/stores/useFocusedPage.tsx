import {create} from 'zustand';
import {PageNames} from '../navigation/PageNames';

type FocusedPageStore = {
  focused: PageNames;
  setFocused: (v: PageNames) => void;
};

const useFocusedPage = create<FocusedPageStore>()(set => ({
  focused: PageNames.Splash,
  setFocused: v => set({focused: v}),
}));

export default useFocusedPage;
