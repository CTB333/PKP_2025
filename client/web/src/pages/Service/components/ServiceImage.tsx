import React from "react";
import { useServiceContext } from "../../../providers";
import { DetailImage } from "../../../components";

export const ServiceImage = () => {
  const { service } = useServiceContext();

  return (
    <DetailImage
      src={service.uriCrop ?? service.uri}
      alt={service.title + " image"}
    />
  );
};
