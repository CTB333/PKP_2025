import { create } from "zustand";
import { IAdmin } from "../interfaces/admin";

type AdminStoreState = {
  admin?: IAdmin;
};

type AdminStore = AdminStoreState & {
  setAdmin: (admin?: IAdmin) => void;
};

export const useAdminStore = create<AdminStore>()((set) => ({
  admin: undefined,
  setAdmin: (admin) => set({ admin }),
}));
