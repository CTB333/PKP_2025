import EventController from "../controllers/eventController";
import PaymentController from "../controllers/paymentController";
import UserController from "../controllers/userController";
import { ServerSocket } from "../interfaces/sockets";
import ServerEmitter, { ServerEmitterPaths } from "../services/serverEmitter";
import { EmitUserNotificationParams } from "../services/types/serverEmitterTypes";
import { PaymentIntentMetaData } from "../services/types/stripeServiceTypes";

export const SocketServerEventRoutes = (io: ServerSocket) => {
  // User Server Events

  ServerEmitter.on(
    ServerEmitterPaths.UserNotification,
    async (params: EmitUserNotificationParams) =>
      await UserController.createNotification(
        params,
        ({ user, notificationId }) =>
          io.emit(`user/notification/new`, user, notificationId),
        (err) => {}
      )
  );

  // Event Server Events

  ServerEmitter.on(
    ServerEmitterPaths.EventPaymentSuccess,
    (metaData: PaymentIntentMetaData) => {
      io.emit(`/event/payment/success:success`, metaData);
    }
  );

  ServerEmitter.on(
    ServerEmitterPaths.EventPaymentFailed,
    (params: PaymentIntentMetaData) => {
      io.emit(`/event/payment/failed:success`, params);
    }
  );

  ServerEmitter.on(ServerEmitterPaths.AsyncEventUpdate, (eventId: string) =>
    io.emit(`event/async/update:success`, eventId)
  );

  // Payment Server Events

  ServerEmitter.on(
    ServerEmitterPaths.RefundPayment,
    async (metaData: PaymentIntentMetaData) =>
      await PaymentController.refundPayment(
        metaData,
        (response) => io.emit(`/payment/refund`, response),
        (err) => {}
      )
  );
};
