import { Router } from "express";
import AdminController from "../controllers/adminController";

const ExpressAdminRoutes = Router();

ExpressAdminRoutes.post(`/get`, (req, res) =>
  AdminController.getAdmins(
    req.body,
    (response) => res.send(response),
    (err) => res.send({ err })
  )
);

ExpressAdminRoutes.post(`/login`, (req, res) =>
  AdminController.login(
    req.body,
    (response) => res.send(response),
    (err) => res.send({ err })
  )
);

ExpressAdminRoutes.post(`/create`, (req, res) =>
  AdminController.createAdmin(
    req.body,
    (response) => res.send(response),
    (err) => res.send({ err })
  )
);

export default ExpressAdminRoutes;
