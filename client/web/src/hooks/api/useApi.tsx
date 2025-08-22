import {
  IAddress,
  IEvent,
  IPayment,
  IReview,
  IService,
  IUser,
} from "../../interfaces";
import { IAdmin } from "../../interfaces/admin";
import { IWaitlist, IWaitlistQuestion } from "../../interfaces/waitlist";
import { useFetch, FetchCB, FetchResponse } from "./useFetch";

export const useApi = () => {
  const { get, post } = useFetch();

  const postGetInvolvedV2 = (
    data: {
      oldFormId?: string;
      waitlist?: {
        waitlistId: string;
        name: string;
        email: string;
        sendEmail: boolean;
        showOrganizerForm: boolean;
        showVendorForm: boolean;
        vendorQuestions: IWaitlistQuestion[];
        organizerQuestions: IWaitlistQuestion[];
      };
    },
    cb: (response: FetchResponse<{ waitlist: IWaitlist }>) => void
  ) => {
    post(`/waitlist/create`, data, cb);
  };

  const postGetInvolved = (
    data: { name: string; email: string; idea: string; sendEmail: boolean },
    cb: (response: FetchResponse<{}>) => void
  ) => {
    post(`/waitlist/create`, data, cb);
  };

  const postAdminAuth = (
    data: { userName: string; password: string },
    cb: FetchCB<{ admin: IAdmin }>
  ) => {
    post(`/admin/login`, data, cb);
  };

  const postGetAllEvents = (cb: FetchCB<{ events: IEvent[] }>) => {
    post("/event/get", { all: true, eventIds: [] }, cb);
  };

  const postGetUsers = (cb: FetchCB<{ users: IUser[] }>) => {
    post("/user/get", { all: true, userIds: [] }, cb);
  };

  const postGetServices = (cb: FetchCB<{ services: IService[] }>) => {
    post("/service/get", { all: true, serviceIds: [] }, cb);
  };

  const postGetAllAdmins = (cb: FetchCB<{ admins: IAdmin[] }>) => {
    post(`/admin/get`, { all: true, adminIds: [] }, cb);
  };

  const postGetPayments = (cb: FetchCB<{ payments: IPayment[] }>) => {
    post(`/payment/get`, { all: true, paymentIds: [] }, cb);
  };

  const postGetReviews = (cb: FetchCB<{ reviews: IReview[] }>) => {
    post(`/review/get`, { all: true, reviewIds: [] }, cb);
  };

  const GET_FAKE_DATA = (cb: FetchCB<{}>) => {
    get(`/test/data`, cb);
  };

  const postAutoCompleteAddress = (
    data: {
      address: string;
      requestCount: number;
    },
    cb: FetchCB<{ addresses: IAddress[] }>
  ) => {
    post(`/address/autocomplete`, data, cb);
  };

  return {
    postGetInvolvedV2,
    postGetInvolved,
    postAdminAuth,
    postGetAllEvents,
    postGetUsers,
    postGetServices,
    postGetAllAdmins,
    postGetPayments,
    postGetReviews,
    postAutoCompleteAddress,

    GET_FAKE_DATA,
  };
};
