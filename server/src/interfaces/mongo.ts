import {
  BeAnObject,
  IObjectWithTypegooseFunction,
} from "@typegoose/typegoose/lib/types";
import mongoose, { ClientSession, HydratedDocument } from "mongoose";

export type Session = ClientSession | null;

export type MongoDoc<T> = mongoose.Document<unknown, BeAnObject, T> &
  Omit<
    T & {
      _id: mongoose.Types.ObjectId;
    },
    "typegooseName"
  > &
  IObjectWithTypegooseFunction;
