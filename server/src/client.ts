import { io } from "socket.io-client";
import Log from "./utils/Log";
import { EventModel } from "./models/eventModel";
import { ServiceModel } from "./models/serviceModel";
import { User, UserModel } from "./models/userModel";
import { MongoDoc } from "./interfaces/mongo";
import mongoose from "mongoose";

const socket = io("http://localhost:3051");

const clearAllEvents = async () => {
  const db = `mongodb+srv://Colin:Colin@pkpdev.hnxac.mongodb.net/${"testing"}?retryWrites=true&w=majority`;
  mongoose
    .connect(db, {
      // keepAlive: true,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4, // Use IPv4, skip trying IPv6
      autoIndex: true,
    })
    .then(async () => {
      Log.green(`DB Connected`);
      await EventModel.deleteMany({}, { maxTimeMS: 100000 });
      await ServiceModel.deleteMany({}, { maxTimeMS: 100000 });
      const users = (await UserModel.find({})) as MongoDoc<User>[];
      await Promise.all(
        users.map(async (usr) => {
          usr.services = [];
          usr.events = [];
          usr.notifications = [];
          return await usr.save();
        })
      );
      Log.green(`Deletion done`);
    });
};

const doAsTold = async () => {
  await Promise.all(
    (
      await EventModel.find({})
    ).map(async (event) => {
      event.lastUpdated = new Date().getTime();
      return await event.save();
    })
  );

  Log.green(`Did as told`);
};

const testSignUp = () => {
  Log.blue(`Signing Up`);

  socket.emit("user/signup", {
    userName: "Johnny",
    firstName: "John",
    lastName: "Doe",
    email: "johndoe@gmail.com",
    phone: "8888888888",
    password: "johndoe",
    age: 21,
  });

  socket.on("user/signup:success", (response) => {
    Log.green(`Signup Success:`);
    Log.space(Log.json(response));
  });
  socket.on("user/signup:error", (err) => {
    Log.red(`Signup Error: ${err}`);
  });
};

const testLogin = () => {
  Log.blue(`Logging In`);

  socket.emit("user/login", {
    email: "johndoe@gmail.com",
    password: "johndoe",
  }); // userId: 66799442b181b7dd595ad4e6

  socket.on("user/login:success", (response) => {
    Log.green(`Login Success:`);
    Log.space(Log.json(response));
  });
  socket.on("user/login:error", (err) => {
    Log.red(`Login Error: ${err}`);
  });
};

const testCreateEvent = () => {
  Log.blue(`Creating Event`);

  const data = {
    userId: `66799442b181b7dd595ad4e6`,
    title: `Typegoose Event`,
    desc: `It is required to put nested properties in their own class because of how typescript reflection works, it currently just translates { someprop: string } to Object in reflection. Also, under the hood, typegoose creates the schemas that would be equivalent to writing:`,
    dates: [
      {
        start: new Date("06/31/24").getTime(),
      },
    ],
  };

  socket.emit(`event/create`, data);

  socket.on("event/create:success", (response) => {
    Log.green(`Create Event Success:`);
    Log.space(Log.json(response));
  });
  socket.on("event/create:error", (err) => {
    Log.red(`Create Event Error: ${err}`);
  });
};

socket.on("connect", () => {
  Log.log(``);
  Log.space(`Client Started`);

  // testSignUp();
  // testLogin();

  // clearAllEvents();
  // .then(testCreateEvent)
  // .catch((err) => Log.red(`Could Not Clear Events: ${err}`));

  // doAsTold();
});

// setTimeout(() => {
//   testSignUp();
// }, 1000);
