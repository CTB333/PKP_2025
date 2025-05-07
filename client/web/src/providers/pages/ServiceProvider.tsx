import React, { createContext, PropsWithChildren, useContext } from "react";
import { IService } from "../../interfaces";

type ServiceProviderProps = {
  service: IService;
};

type ServiceContext = {
  service: IService;
};

const Context = createContext<ServiceContext>({
  service: {
    serviceId: "",
    title: "",
    desc: "",
    categories: [],
    uri: "",
    organizerId: "",
    events: [],
  },
});

export const useServiceContext = () => useContext(Context);

export const ServiceProvider = ({
  children,
  service,
}: PropsWithChildren<ServiceProviderProps>) => {
  return <Context.Provider value={{ service }}>{children}</Context.Provider>;
};
