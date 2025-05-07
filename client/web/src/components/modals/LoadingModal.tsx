import React from "react";
import { BaseModalProps, BaseModal } from "./BaseModal";
import { CircularProgress } from "@mui/material";

type LoadingModalProps = BaseModalProps & {};

export const LoadingModal = ({ isOpen }: LoadingModalProps) => {
  return (
    <BaseModal width="auto" isOpen={isOpen}>
      <CircularProgress />
    </BaseModal>
  );
};
