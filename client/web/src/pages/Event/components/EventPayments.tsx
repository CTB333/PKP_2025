import { Stack, Typography, useTheme } from "@mui/material";
import { EventHeader } from ".";
import { BorderStack, LineChart, PaymentRows } from "../../../components";
import { useEventPayments } from "../../../hooks";

export const EventPayments = () => {
  const theme = useTheme();
  const { chartProps, allEventPayments, users, event, toPayment } =
    useEventPayments();

  return (
    <BorderStack
      stackProps={{
        flex: 1,
        spacing: 1,
        // pl: 2
      }}
    >
      <EventHeader small title="Payments">
        {(event.vendorsMustPay || event.vendorsMustPayDeposit) && (
          <Stack direction={"row"} spacing={2} mt={1}>
            {event.vendorsMustPay && (
              <Typography color={theme.palette.text.disabled}>
                Vendor Charge: ${event.vendorCharge.toFixed(2)}
              </Typography>
            )}
            {event.vendorsMustPayDeposit && (
              <Typography color={theme.palette.text.disabled}>
                Vendor Deposit: ${event.vendorDepositCharge.toFixed(2)}
              </Typography>
            )}
          </Stack>
        )}
      </EventHeader>

      <Stack width={"100%"} height={400} pt={2}>
        <LineChart {...chartProps} />
      </Stack>

      <Stack
        pt={2}
        position={"relative"}
        width={"100%"}
        maxHeight={500}
        sx={{ overflowY: allEventPayments.length > 3 ? "scroll" : "auto" }}
      >
        <PaymentRows
          onPress={toPayment}
          absolute={false}
          payments={allEventPayments}
          users={users}
        />
      </Stack>
    </BorderStack>
  );
};
