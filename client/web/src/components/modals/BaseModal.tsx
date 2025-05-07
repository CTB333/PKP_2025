import { Card, Modal, Stack } from "@mui/material";
import { PropsWithChildren } from "react";

export type BaseModalProps = {
  isOpen: boolean;
  close?: () => void;
  width?: string;
};

export const BaseModal = ({
  children,
  isOpen,
  width = "40vw",
  close,
}: PropsWithChildren<BaseModalProps>) => {
  return (
    <Modal open={isOpen}>
      <Stack
        position={"relative"}
        alignItems={"center"}
        justifyContent={"center"}
        sx={{ width: "100%", height: "100%" }}
      >
        <Stack
          onClick={close}
          position={"absolute"}
          top={0}
          left={0}
          bottom={0}
          right={0}
        />
        <Card sx={{ pointerEvents: "all", zIndex: 1 }}>
          <Stack width={width} p={4}>
            {children}
          </Stack>
        </Card>
      </Stack>
    </Modal>
  );
};
