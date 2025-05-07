import { IEvent, IPayment } from "../../interfaces";

type UseGetEventPaymentsProps = {
  event: IEvent;
  payments: IPayment[];
};

export const useGetEventPayments = ({
  event,
  payments,
}: UseGetEventPaymentsProps) => {
  const allDepositIds = [
    ...new Set(
      event.vendors
        .map((vendor) => vendor.depositId)
        .filter((id) => id) as string[]
    ),
  ];
  const allVendorPaymentIds = [
    ...new Set(
      event.vendors
        .map((vendor) => vendor.paymentId)
        .filter((id) => id) as string[]
    ),
  ];
  const allPaymentIds = allVendorPaymentIds.concat(allDepositIds);

  const allEventPayments = payments.filter((payment) =>
    allPaymentIds.includes(payment.paymentId)
  );
  const allDeposits = payments.filter((payment) =>
    allDepositIds.includes(payment.paymentId)
  );
  const allVendorPayments = payments.filter((payment) =>
    allVendorPaymentIds.includes(payment.paymentId)
  );

  return {
    payments: {
      all: allEventPayments,
      deposits: allDeposits,
      vendor: allVendorPayments,
    },
    ids: {
      all: allPaymentIds,
      deposits: allDepositIds,
      vendor: allVendorPaymentIds,
    },
  };
};
