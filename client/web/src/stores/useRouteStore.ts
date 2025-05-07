import { create } from "zustand";

type RouteStoreState = {
  routes: string[];
  addRoute: (route: string) => void;
};

export const useRouteStore = create<RouteStoreState>()((set) => ({
  routes: [],
  addRoute: (route: string) =>
    set((state) => ({ routes: [...state.routes, route] })),
}));
