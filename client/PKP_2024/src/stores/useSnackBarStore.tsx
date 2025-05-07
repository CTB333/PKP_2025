import {produce} from 'immer';
import {create} from 'zustand';

const initialDuration = 1750;

export enum SnackBarType {
  Normal = 'Normal',
  Error = 'Error',
  Success = 'Success',
}

type SnackBarState = {
  msg: string;
  type: SnackBarType;
  duration: number;
  isOpen: boolean;
};

type SnackBarStoreState = {
  snackBar: SnackBarState;
  callBack: () => void;
};

type SnackBarStore = SnackBarStoreState & {
  successMsg: (msg: string, duration?: number) => void;
  errorMsg: (msg: string, duration?: number) => void;
  normalMsg: (msg: string, duration?: number) => void;
  close: () => void;
  setCallBack: (cb?: () => void) => void;
};

export const useSnackBarStore = create<SnackBarStore>()((set, getState) => ({
  snackBar: {
    msg: '',
    isOpen: false,
    duration: initialDuration,
    type: SnackBarType.Success,
  },
  callBack: () => {},
  successMsg: (msg: string, duration: number = initialDuration) =>
    set(state => ({
      snackBar: {msg, duration, type: SnackBarType.Success, isOpen: true},
    })),
  errorMsg: (msg: string, duration: number = initialDuration) =>
    set(state => ({
      snackBar: {msg, duration, type: SnackBarType.Error, isOpen: true},
    })),
  normalMsg: (msg: string, duration: number = initialDuration) =>
    set(state => ({
      snackBar: {msg, duration, type: SnackBarType.Normal, isOpen: true},
    })),
  close: () => {
    set(state =>
      produce(state, draft => {
        draft.snackBar.isOpen = false;
      }),
    );
    getState().callBack();
  },
  setCallBack: (cb: () => void = () => {}) => set(state => ({callBack: cb})),
}));
