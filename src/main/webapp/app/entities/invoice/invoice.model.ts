import dayjs from 'dayjs/esm';

import { IBankAccount } from 'app/entities/bank-account/bank-account.model';
import { InvoiceStatus } from 'app/entities/enumerations/invoice-status.model';

export { InvoiceStatus };

export interface IInvoice {
  id: number;
  number?: string | null;
  date?: dayjs.Dayjs | null;
  dueDate?: dayjs.Dayjs | null;
  amount?: number | null;
  status?: keyof typeof InvoiceStatus | null;
  deleted?: boolean | null;
  bankAccount?: Pick<IBankAccount, 'id' | 'name'> | null;
}

export type NewInvoice = Omit<IInvoice, 'id'> & { id: null };
