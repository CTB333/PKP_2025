import { Stack, StackProps } from "@mui/material";
import React, {
  forwardRef,
  PropsWithChildren,
  Ref,
  useImperativeHandle,
  useRef,
} from "react";
import { padding, toString } from "../../utility";

export type PageHandle = {
  scrollTo: (options?: ScrollToOptions) => void;
};

export const Page = forwardRef(
  (
    {
      children,
      scrollable = false,
      stackProps,
    }: PropsWithChildren<{ scrollable?: boolean; stackProps?: StackProps }>,
    ref: Ref<PageHandle>
  ) => {
    const stackRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      scrollTo: (screenOptions?: ScrollToOptions) => {
        if (!stackRef.current) return;

        stackRef.current.scrollTo(screenOptions);
      },
    }));

    const props: StackProps = {
      spacing: 4,
      flex: 1,
      width: "100%",
      ...stackProps,
      ...padding({ pv: 4 }),
    };
    const rootProps: StackProps = scrollable
      ? { width: "100%", height: "100%", flex: 1, position: "relative" }
      : props;

    return (
      <Stack {...rootProps}>
        {scrollable ? (
          <Stack
            position={"absolute"}
            top={0}
            left={0}
            width={"100%"}
            height={"100%"}
          >
            <Stack
              ref={stackRef}
              position={"relative"}
              width={"100%"}
              height={"100%"}
              {...props}
              sx={{ overflowY: "scroll" }}
            >
              {children}
            </Stack>
          </Stack>
        ) : (
          children
        )}
      </Stack>
    );
  }
);
