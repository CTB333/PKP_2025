import {create} from 'zustand';
import {IUser} from '../interfaces/user';
import {PayoutInfoBuisnessType} from '../interfaces/payout';

const defaultUserString = '_DefaultUser';

export const DefaultUser: IUser = {
  userId: defaultUserString,
  userName: defaultUserString,
  firstName: defaultUserString,
  lastName: defaultUserString,
  email: defaultUserString,
  phone: defaultUserString,
  dob: new Date().getTime(),
  password: defaultUserString,
  events: [],
  services: [],
  notifications: [],
  paymentInfo: {
    customerId: '',
    paymentMethods: [],
    refundIds: [],
  },
  bankAccount: {
    bankAccountId: '',
    name: '',
    currency: '',
    last4: '',
    routingNumber: '',
    country: '',
    isValid: false,
  },
  payoutInfo: {
    buisnessType: PayoutInfoBuisnessType.Individual,
    structure: '',
    connectId: '',
    taxId: '',
    companyName: '',
    companyUrl: '',
    payouts: [],
    hasUrl: false,
    isValid: false,
  },
};

type UserStoreState = {
  user: IUser;
};

type UserStore = UserStoreState & {
  setUser: (v: IUser) => void;
  isLoggedIn: () => boolean;
};

export const useUserStore = create<UserStore>()((set, getState) => ({
  user: DefaultUser,
  setUser: user => set(state => ({user})),
  isLoggedIn: () => getState().user.userId !== DefaultUser.userId,
}));
