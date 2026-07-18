import noticesJson from '../mock/notices.json';
import taxJson from '../mock/tax.json';
import paymentsJson from '../mock/payments.json';
import certificatesJson from '../mock/certificates.json';
import type { Certificate, Notice, Payment, TaxItem } from '../types';
const delay = <T,>(value: T): Promise<T> => new Promise((resolve) => setTimeout(() => resolve(value), 450));
export const mockApi = {
  notices: () => delay(noticesJson as Notice[]), tax: () => delay(taxJson as TaxItem[]),
  payments: () => delay(paymentsJson as Payment[]), certificates: () => delay(certificatesJson as Certificate[]),
};
