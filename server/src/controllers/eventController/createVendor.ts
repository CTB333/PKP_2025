import EventDB from "../../db/eventDb";
import PaymentDB from "../../db/paymentDb";
import ServiceDB from "../../db/serviceDb";
import {
  NotificationAction,
  NotificationType,
} from "../../interfaces/notifications";
import BuisnessLogic from "../../logic";
import ServerEmitter from "../../services/serverEmitter";
import StripeService from "../../services/stripeService";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import EventValidation from "../../validation/eventValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {}) => void;

const createVendor = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async (sessionMethods) =>
      await TryCatch(
        async () => {
          const vendorData = await EventValidation.createVendor(
            rawData,
            sessionMethods.session
          );
          const userData = await UserValidation.mustBeAuth(rawData);

          const { event } = await BuisnessLogic.Events.createVendor(
            { ...vendorData, ...userData },
            sessionMethods
          );
          // DEPRECIATED
          /**
          const incomingServiceIds = incomingServices.map(
            (service) => service.serviceId
          );

          const oldServicesFromUser = oldEvent.vendors.filter(
            (vendor) => vendor.applicantId === userId
          );

          // removes services from an event
          //
          // if there are no incoming services refund the
          // deposit and payment only once
          //
          // if there is at least one incoming service save the
          // depositId and paymentId for the later operations
          let refunded = false;
          let savedDepositId: undefined | string = undefined;
          let savedPaymentId: undefined | string = undefined;

          const servicesToRemove = oldServicesFromUser.filter(
            (vendor) => !incomingServiceIds.includes(vendor.serviceId)
          );
          for await (let service of servicesToRemove) {
            if (
              !refunded &&
              (service.depositId || service.paymentId) &&
              incomingServices.length === 0
            ) {
              if (service.depositId)
                await PaymentDB.refundById(service.depositId, session);

              if (service.paymentId)
                await PaymentDB.refundById(service.paymentId, session);

              refunded = true;
            }

            if (incomingServices.length !== 0) {
              savedDepositId = service.depositId;
              savedPaymentId = service.paymentId;
            }

            await EventDB.removeVendor(eventId, service.serviceId, session); // remove vendor from event
          }

          // update existing vendor dates
          const servicesToUpdate = oldServicesFromUser.filter((vendor) =>
            incomingServiceIds.includes(vendor.serviceId)
          );

          for await (let serviceToUpdate of servicesToUpdate) {
            let incomingServiceDate = incomingServices.find(
              (incomingServiceDate) =>
                incomingServiceDate.serviceId === serviceToUpdate.serviceId
            )!;

            if (incomingServices.length !== 0) {
              savedDepositId = serviceToUpdate.depositId;
              savedPaymentId = serviceToUpdate.paymentId;
            }

            await EventDB.updateVendorDates(
              eventId,
              incomingServiceDate,
              session
            ); // currently does not do anything if service is not found
          }

          // add new services to event
          // attatch incoming deposit or previously made deposit
          // and previously made full payment id if defined
          const existingServiceIds = oldServicesFromUser.map(
            (service) => service.serviceId
          );
          const servicesToAdd = incomingServices.filter(
            (service) => !existingServiceIds.includes(service.serviceId)
          );
          for await (let serviceDate of servicesToAdd) {
            await EventDB.addVendor(
              {
                eventId,
                applicantId: userId,
                serviceDate,
                depositId: paymentId ?? savedDepositId,
                paymentId: savedPaymentId,
              },
              session
            );
            await ServiceDB.addEvent(serviceDate.serviceId, eventId, session); // Add service to event
          }

          const event = (
            await EventDB.findByIdError(eventId, session)
          ).toClientEvent();

          await commit();

          ServerEmitter.emitAsyncEventUpdate(eventId);

          // send event update notification
          setTimeout(() => {
            if (incomingServices.length > 0)
              ServerEmitter.emitUserNotification({
                userId: event.organizerId,
                title:
                  servicesToUpdate.length == 0 && servicesToRemove.length == 0
                    ? `${user.userName} has applied to your event ${event.title}`
                    : `${user.userName} has updated their application to your event ${event.title}`,
                type: NotificationType.Event,
                action: NotificationAction.EventManagement,
                data: {
                  eventId,
                  userId,
                },
              });
          }, 250);

          */

          onSuccess({ event });
        },
        async (err) => {
          onError(err);
          await sessionMethods.abort();
        }
      )
  );

export default createVendor;
