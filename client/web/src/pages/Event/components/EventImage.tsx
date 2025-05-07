import React from "react";
import { useEventContext } from "../../../providers";
import { DetailImage } from "../../../components";

export const EventImage = () => {
  const { event } = useEventContext();

  return (
    <DetailImage
      src={event.imageCrop ?? event.image}
      alt={event.title + " image"}
    />
  );
};
