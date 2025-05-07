import EventEmitter from "events";
import {
  INotificationData,
  NotificationType,
} from "../interfaces/notifications";
import { EmitUserNotificationParams } from "./types/serverEmitterTypes";
import Log from "../utils/Log";
import { PaymentIntentMetaData } from "./types/stripeServiceTypes";

export enum ServerEmitterPaths {
  AsyncEventUpdate = `/event/async/update`,
  EventPaymentSuccess = `/event/payment/success`,
  UserNotification = `/user/notification/create`,
  RefundPayment = `/payment/refund`,
  EventPaymentFailed = `/event/payment/failed`,
}

class ServerEmitterClass extends EventEmitter {
  logPrefix: string = `[server-emitter]:`;

  emitAsyncEventUpdate(eventId: string) {
    const path = ServerEmitterPaths.AsyncEventUpdate;
    Log.space(`${this.logPrefix} ${path}`);
    this.emit(path, eventId);
  }

  emitEventPaymentSuccess(params: PaymentIntentMetaData) {
    const path = ServerEmitterPaths.EventPaymentSuccess;
    Log.space(`${this.logPrefix} ${path}`);
    this.emit(path, params);
  }

  emitUserNotification(params: EmitUserNotificationParams) {
    const path = ServerEmitterPaths.UserNotification;
    Log.space(`${this.logPrefix} ${path}`);
    this.emit(path, params);
  }

  emitRefundPayment(params: PaymentIntentMetaData) {
    const path = ServerEmitterPaths.RefundPayment;
    Log.space(`${this.logPrefix} ${path}`);
    this.emit(path, params);
  }

  emitEventPaymentFailed(params: PaymentIntentMetaData) {
    const path = ServerEmitterPaths.EventPaymentFailed;
    Log.space(`${this.logPrefix} ${path}`);
    this.emit(path, params);
  }
}

const ServerEmitter = new ServerEmitterClass();

export default ServerEmitter;
