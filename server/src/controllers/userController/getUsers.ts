import UserDB from "../../db/userDb";
import { IUser } from "../../interfaces/user";
import { User } from "../../models/userModel";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { users: IUser[] }) => void;

const getUsers = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { userIds, all } = UserValidation.userIds(rawData);

          let users: User[] = [];

          if (all)
            users = (await UserDB.findAll(session)).map((user) =>
              user.toUser()
            );

          if (!all || userIds.length !== 0)
            users = (await UserDB.findByIds(userIds, session)).map((user) =>
              user.toUser()
            );
          // for await (let userId of userIds) {
          //   const user = (await UserDB.findByIdError(userId, session)).toUser();
          //   users.push(user);
          // }

          onSuccess({
            users,
          });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getUsers;
