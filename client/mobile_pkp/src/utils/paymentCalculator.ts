type Fees = {
  Percent: number;
  Fixed: number;
};

export type CalculatedPayment = {
  amount: number;
  fee: number;
  total: number;
};

var fees: {[key: string]: Fees} = {
  USD: {Percent: 2.9, Fixed: 0.3},
  GBP: {Percent: 2.4, Fixed: 0.2},
  EUR: {Percent: 2.4, Fixed: 0.24},
  CAD: {Percent: 2.9, Fixed: 0.3},
  AUD: {Percent: 2.9, Fixed: 0.3},
  NOK: {Percent: 2.9, Fixed: 2},
  DKK: {Percent: 2.9, Fixed: 1.8},
  SEK: {Percent: 2.9, Fixed: 1.8},
  JPY: {Percent: 3.6, Fixed: 0},
  MXN: {Percent: 3.6, Fixed: 3},
};

const calcApplicationFee = (price: number | string): CalculatedPayment => {
  const amount = typeof price === 'string' ? parseFloat(price) : price;
  const fee = amount * 0.03; // 3% application fee
  return {
    amount: roundToDecimal(amount),
    fee: roundToDecimal(fee),
    total: roundToDecimal(amount + fee),
  };
};

const calcStripeFee = (
  price: number | string,
  currency: string,
): CalculatedPayment => {
  let _fee = fees[currency.toUpperCase()];
  let amount = typeof price === 'string' ? parseFloat(price) : price;
  let total = (amount + _fee.Fixed) / (1 - _fee.Percent / 100);
  let fee = total - amount;

  return {
    amount: roundToDecimal(amount),
    fee: roundToDecimal(fee),
    total: roundToDecimal(total),
  };
};

const roundToDecimal = (num: number) => parseFloat(num.toFixed(2));

const PaymentCalculator = {
  calcApplicationFee,
  calcStripeFee,
};

export default PaymentCalculator;
