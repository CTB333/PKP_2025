import React, {useState} from 'react';
import {EnlistableStatus, EnlistableType} from '../../interfaces/enlistable';
import useGetEvent from '../api/useGetEvent';
import {useGetServices} from '../api/useGetServices';

export enum ApplicantViewing {
  All = 'All',
  Waiting = 'Waiting',
  Rejected = 'Rejected',
  Accepted = 'Accepted',
  FullyPaid = 'Fully Paid',
}

type UseViewServiceApplicants = {
  eventId: string;
  enlistedOnly?: boolean;
};

const useViewServiceApplicants = ({
  eventId,
  enlistedOnly,
}: UseViewServiceApplicants) => {
  const [viewing, setViewing] = useState<ApplicantViewing>(
    enlistedOnly ? ApplicantViewing.Accepted : ApplicantViewing.All,
  );

  const {event, loading: eventLoading} = useGetEvent({eventId});
  const allVendorServices = event ? event.vendors : [];
  const vendorServices =
    viewing === ApplicantViewing.All
      ? allVendorServices
      : viewing === ApplicantViewing.FullyPaid
      ? allVendorServices.filter(
          enlistable =>
            enlistable.status === EnlistableStatus.Accepted &&
            enlistable.depositId !== undefined &&
            enlistable.paymentId !== undefined, // Could cause problems if event does not accept payments
        )
      : allVendorServices.filter(
          enlistable =>
            enlistable.status === (viewing as unknown as EnlistableStatus),
        );

  const allServiceIds = vendorServices.map(enlistable => enlistable.serviceId);
  const serviceIds = vendorServices.map(enlistable => enlistable.serviceId);

  const {
    services: allServices,
    loading: serviceLoading,
    getServices,
  } = useGetServices({
    serviceIds: allServiceIds,
    all: false,
  });
  const services = allServices.filter(service =>
    serviceIds.includes(service.serviceId),
  );

  const loading = eventLoading || serviceLoading;

  return {
    event,
    services,

    loading,

    viewing,

    setViewing,
    refresh: getServices,
  };
};

export default useViewServiceApplicants;
