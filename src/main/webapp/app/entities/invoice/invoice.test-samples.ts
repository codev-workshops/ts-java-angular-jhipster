import dayjs from 'dayjs/esm';

import { IInvoice, NewInvoice } from './invoice.model';

export const sampleWithRequiredData: IInvoice = {
  id: 23451,
  number: 'INV-2026-0001',
  date: dayjs('2026-01-15'),
  amount: 1250.0,
  status: 'DRAFT',
  deleted: false,
};

export const sampleWithPartialData: IInvoice = {
  id: 18422,
  number: 'INV-2026-0002',
  date: dayjs('2026-02-01'),
  dueDate: dayjs('2026-03-03'),
  amount: 4800.5,
  status: 'SENT',
  deleted: false,
};

export const sampleWithFullData: IInvoice = {
  id: 9412,
  number: 'INV-2026-0003',
  date: dayjs('2026-02-10'),
  dueDate: dayjs('2026-03-12'),
  amount: 920.75,
  status: 'PAID',
  deleted: false,
};

export const sampleWithNewData: NewInvoice = {
  number: 'INV-2026-0004',
  date: dayjs('2026-03-01'),
  amount: 640.25,
  status: 'OVERDUE',
  deleted: false,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
