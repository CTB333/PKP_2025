import Express from "express";
import AddressController from "../controllers/addressController";

export const ExpressAddressRouter = Express.Router();

ExpressAddressRouter.post(`/latlng`, async (req, res) => {
  const controller = new AbortController();
  req.socket.on("close", () => {
    controller.abort();
  });

  await AddressController.latlng(
    req.body,
    controller,
    (response) => res.send(response),
    (err) => res.send({ err })
  );
});

ExpressAddressRouter.post(`/from-latlng`, async (req, res) => {
  const controller = new AbortController();
  req.socket.on("close", () => {
    controller.abort();
  });

  await AddressController.addressFromLatLng(
    req.body,
    controller,
    (response) => res.send(response),
    (err) => res.send({ err })
  );
});

ExpressAddressRouter.post(
  `/autocomplete`,
  async (req, res) =>
    await AddressController.autoComplete(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);
