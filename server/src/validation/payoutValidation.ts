import {
  ALL_COMPANY_STRUCTURE,
  ALL_GOVERNMENT_STRUCTURE,
  ALL_INDIVIDUAL_COMPANY_STRUCTURE,
  ALL_NON_PROFIT_STRUCTURE,
  ALL_PAYOUT_INFO_BUISNESS_TYPES,
  CompanyStructure,
  GovernmentStructure,
  IndividualCompanyStructure,
  NonProfitStructure,
  PayoutInfoBuisnessType,
  PayoutInfoStructure,
} from "../interfaces/payout";
import Log from "../utils/Log";
import StringValidation from "./stringValidation";

const hasBuisnessType = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.buisnessType))
    throw new Error(`Missing buisness type`);

  const buisnessType = data.buisnessType;

  if (!ALL_PAYOUT_INFO_BUISNESS_TYPES.includes(buisnessType))
    throw new Error(`Incorrect buisness type`);

  return buisnessType as PayoutInfoBuisnessType;
};

const hasStructure = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.structure))
    throw new Error(`Missing buisness structure`);

  const structure = data.structure;

  if (
    !ALL_COMPANY_STRUCTURE.includes(structure) &&
    !ALL_INDIVIDUAL_COMPANY_STRUCTURE.includes(structure) &&
    !ALL_NON_PROFIT_STRUCTURE.includes(structure) &&
    !ALL_GOVERNMENT_STRUCTURE.includes(structure)
  )
    throw new Error(`Incorrect buisness structure`);

  return structure as PayoutInfoStructure;
};

const hasConnectId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.connectId))
    throw new Error(`Missing connect id`);

  return data.connectId as string;
};

const hasTaxId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.taxId))
    throw new Error(`Missing tax id`);

  return data.taxId as string;
};

const hasBankAccountId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.bankAccountId))
    throw new Error(`Missing bank account id`);

  return data.bankAccountId as string;
};

const hasCompanyName = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.companyName))
    throw new Error(`Missing company name`);

  return data.companyName as string;
};

const createPayout = (data: any) => {
  const taxId = hasTaxId(data);
  const buisnessType = hasBuisnessType(data);

  let companyName = undefined;
  let structure = undefined;

  if (buisnessType !== PayoutInfoBuisnessType.Individual) {
    structure = hasStructure(data);
  }

  if (buisnessType !== PayoutInfoBuisnessType.Individual) {
    companyName = hasCompanyName(data);
  }

  if (data?.companyUrl && StringValidation.isEmptyOrNull(data?.companyUrl))
    throw new Error(`Missing company url`);

  return {
    taxId,
    buisnessType,
    companyName,
    structure,
    companyUrl: data?.companyUrl as string | undefined,
  };
};

const PayoutValidation = {
  hasBuisnessType,
  hasStructure,
  hasConnectId,
  hasTaxId,
  hasBankAccountId,
  hasCompanyName,
  createPayout,
};

export default PayoutValidation;
