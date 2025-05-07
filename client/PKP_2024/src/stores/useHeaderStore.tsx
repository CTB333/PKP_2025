import {ReactNode} from 'react';
import {IconSource} from 'react-native-paper/lib/typescript/components/Icon';
import {create} from 'zustand';

type MenuItem = {
  title: string;
  active?: boolean;
  onPress?: () => void;
};

export type HeaderIcon =
  | {
      icon: IconSource;
      badge?: number;
      rotation?: number;
      menuOptions?: MenuItem[];
      color?: string;
      loading?: boolean;
      onPress?: () => void;
    }
  | undefined
  | null;

export type HeaderStoreState = {
  title?: string;
  subTitle?: string;

  leftIcons: HeaderIcon[];
  rightIcons: HeaderIcon[];

  leftComponent: ReactNode;
  rightComponent: ReactNode;

  onSubTitle?: () => void;
};

type HeaderStore = HeaderStoreState & {
  setTitle: (txt?: string) => void;
  setSubTitle: (txt?: string) => void;
  setOnSubTitle: (func?: () => void) => void;

  setLeftIcons: (icons: HeaderIcon[]) => void;
  setRightIcons: (icons: HeaderIcon[]) => void;

  setLeftComponent: (component: ReactNode) => void;
  setRightComponents: (component: ReactNode) => void;
};

export const useHeaderStore = create<HeaderStore>()(set => ({
  title: undefined,
  subTitle: undefined,
  onSubTitle: undefined,

  leftIcons: [],
  rightIcons: [],

  leftComponent: null,
  rightComponent: null,

  setTitle: txt => set(state => ({title: txt})),
  setSubTitle: txt => set(state => ({subTitle: txt})),
  setOnSubTitle: func => set(state => ({onSubTitle: func})),

  setLeftIcons: icons => set(state => ({leftIcons: icons})),
  setRightIcons: icons => set(state => ({rightIcons: icons})),

  setLeftComponent: component => set(state => ({leftComponent: component})),
  setRightComponents: component => set(state => ({rightComponent: component})),
}));
