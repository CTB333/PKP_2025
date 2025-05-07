import { PropsWithChildren } from "react";
import { DetailHeader, DetailHeaderProps } from "../../../components";

type EventHeaderProps = DetailHeaderProps;

export const EventHeader = (props: PropsWithChildren<EventHeaderProps>) => {
  return <DetailHeader {...props} />;
};
