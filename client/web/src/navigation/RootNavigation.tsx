import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import {
  HomePage,
  RootLayout,
  AuthPage,
  DashboardLayout,
  EventsPage,
  ServicesPage,
  UsersPage,
  AdminsPage,
  PaymentsPage,
  EventPage,
  AdminRoutePage,
  PayoutsPage,
  ServicePage,
  UserPage,
  PaymentPage,
  PayoutPage,
  FeedbackPage,
} from "../pages";
import { DataProvider, FeedbackProvider } from "../providers";
import { CONSTANTS } from "../constants";

const RootNavigation = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index path="/" element={<Navigate to={"/home"} />} />
          <Route path="/home" element={<HomePage />} />
          <Route
            path="/feedback"
            element={
              <FeedbackProvider>
                <FeedbackPage />
              </FeedbackProvider>
            }
          />

          {CONSTANTS.env !== "PRODUCTION" && (
            <Route
              path="/admin"
              element={
                <DataProvider>
                  <AdminRoutePage />
                </DataProvider>
              }
            >
              <Route element={<DashboardLayout />}>
                <Route index element={<Navigate to={"events"} />} />
                <Route path="events" element={<EventsPage />} />
                <Route path="events/:eventId" element={<EventPage />} />

                <Route path="services" element={<ServicesPage />} />
                <Route path="services/:serviceId" element={<ServicePage />} />

                <Route path="users" element={<UsersPage />} />
                <Route path="users/:userId" element={<UserPage />} />

                <Route path="admins" element={<AdminsPage />}></Route>

                <Route path="payouts" element={<PayoutsPage />} />
                <Route path="payouts/:payoutId" element={<PayoutPage />} />

                <Route path="payments" element={<PaymentsPage />} />
                <Route path="payments/:paymentId" element={<PaymentPage />} />
              </Route>

              <Route path="login" element={<AuthPage />} />
            </Route>
          )}
        </Route>

        <Route path="*" element={<Navigate to={"/"} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default RootNavigation;
