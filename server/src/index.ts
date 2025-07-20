import Express from "express";
import DotEnv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";
import Log from "./utils/Log";
import { ExpressUserRoutes, SocketUserRoutes } from "./routes/userRoutes";
import { json } from "body-parser";
import mongoose from "mongoose";
import { ExpressEventRoutes, SocketEventRoutes } from "./routes/eventRoutes";
import UploadRouter from "./routes/uploadRoutes";
import fileUpload from "express-fileupload";
import path from "path";
import { ExpressSearchRoutes, SocketSearchRoutes } from "./routes/searchRoutes";
import { ExpressReviewRoutes, SocketReviewRoutes } from "./routes/reviewRoutes";
import {
  ExpressPaymentRoutes,
  SocketPaymentRoutes,
} from "./routes/paymentRoutes";
import WebHookRoutes from "./routes/webHookRoutes";
import ServerJob from "./services/serverJobs";
import {
  ExpressServiceRoutes,
  SocketServiceRoutes,
} from "./routes/serviceRoutes";
import { ExpressAddressRouter } from "./routes/addressRoutes";
import { SocketServerEventRoutes } from "./routes/serverEventRoutes";
import { ExpressFeedbackRoutes } from "./routes/feedbackRoutes";
import ExpressWaitlistRoutes from "./routes/waitlistRoutes";
import cors from "cors";
import AdminDB from "./db/adminDb";
import UniqueId from "./utils/UniqueId";
import { AdminType } from "./interfaces/admin";
import Hash from "./utils/Hash";
import ExpressAdminRoutes from "./routes/adminRoutes";
import { createFakeData } from "./test/src/createData";
import { ExpressNotificationRouter } from "./routes/notificationRoute";
import { initializeFirebase } from "./services/firebaseService";

DotEnv.config();

const app = Express();
const server = createServer(app);
const port = process.env.PORT;
initializeFirebase();
const io = new Server(server, {
  cors: {
    // origin: [
    //   "http://localhost:8081"
    // ],
    origin: "*",
  },
  /* options */
});

const staticImages = path.join(__dirname, "images/public");

app.use("/webhooks", WebHookRoutes);

app.use(json());
app.use(fileUpload());
app.use(cors());

app.use("/", Express.static(staticImages));

app.use((req, res, next) => {
  Log.log(
    `[server-api]: ${req.method} ${req.url} - ${new Date().toLocaleString()}`
  );
  Log.space(Log.json(req.body));
  next();
});

app.use("/upload", UploadRouter);

app.use("/address", ExpressAddressRouter);

app.use("/payment", ExpressPaymentRoutes);

app.use("/event", ExpressEventRoutes);

app.use("/user", ExpressUserRoutes);

app.use("/service", ExpressServiceRoutes);

app.use("/review", ExpressReviewRoutes);

app.use("/search", ExpressSearchRoutes);

app.use("/feedback", ExpressFeedbackRoutes);

app.use("/waitlist", ExpressWaitlistRoutes);

app.use("/admin", ExpressAdminRoutes);

app.use("/notification", ExpressNotificationRouter);

app.get("/test/data", async (req, res) => {
  try {
    const data = await createFakeData();
    return res.send(JSON.stringify(data, null, 2));
  } catch (err: any) {
    Log.red(`Error:`, false);
    Log.yellow(err.message);
  }
  res.send({});
});

app.get("/test", async (req, res) => {
  console.log("Testing server");
  // try {
  //   const password = await Hash.encrypt("MacLeod3!!03");
  //   AdminDB.createAdmin({
  //     adminId: UniqueId(),
  //     adminType: AdminType.Super,
  //     password,
  //     userName: "ctondreau",
  //   });
  // } catch (err: any) {
  //   Log.red(`Error:`, false);
  //   Log.yellow(err.message);
  // }
  res.send("Done\n");
});

io.on("connection", (socket) => {
  Log.blue(`[socket ${socket.id}]: Connected`);

  socket.onAny((eventName, ...args) => {
    const skipArgs =
      (eventName as string).includes("event:create:images") || !args;

    Log.log("[server-socket]: " + eventName);
    !skipArgs && Log.log(Log.json(args));
  });

  SocketUserRoutes(io, socket);
  SocketEventRoutes(io, socket);
  SocketServiceRoutes(io, socket);
  SocketPaymentRoutes(io, socket);
  SocketReviewRoutes(io, socket);
  SocketSearchRoutes(io, socket);
});

SocketServerEventRoutes(io);

const db = `mongodb+srv://Colin:Colin@pkpdev.hnxac.mongodb.net/${"testing"}?retryWrites=true&w=majority`;
mongoose
  .connect(db, {
    // keepAlive: true,
    connectTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    family: 4, // Use IPv4, skip trying IPv6
    autoIndex: true,
  })
  .then(() =>
    server.listen(port, () => {
      Log.blue(`[server]: DB & Server is running at http://localhost:${port}`);
      new ServerJob();
    })
  )
  .catch((err) => Log.red(`[server]: Database failed to connect\n${err}`));
