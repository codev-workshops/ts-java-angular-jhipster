import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { DATE_FORMAT } from 'app/config/input.constants';
import { IInvoice } from '../invoice.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../invoice.test-samples';

import { InvoiceService, RestInvoice } from './invoice.service';

const requireRestSample: RestInvoice = {
  ...sampleWithRequiredData,
  date: sampleWithRequiredData.date?.format(DATE_FORMAT),
  dueDate: sampleWithRequiredData.dueDate?.format(DATE_FORMAT),
};

describe('Invoice Service', () => {
  let service: InvoiceService;
  let httpMock: HttpTestingController;
  let expectedResult: IInvoice | IInvoice[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(InvoiceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.find(123).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should create an Invoice', () => {
      const invoice = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(invoice).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update an Invoice', () => {
      const invoice = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(invoice).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update an Invoice', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Invoice', () => {
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete an Invoice', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addInvoiceToCollectionIfMissing', () => {
      it('should add an Invoice to an empty array', () => {
        const invoice: IInvoice = sampleWithRequiredData;
        expectedResult = service.addInvoiceToCollectionIfMissing([], invoice);
        expect(expectedResult).toEqual([invoice]);
      });

      it('should not add an Invoice to an array that contains it', () => {
        const invoice: IInvoice = sampleWithRequiredData;
        const invoiceCollection: IInvoice[] = [{ ...invoice }, sampleWithPartialData];
        expectedResult = service.addInvoiceToCollectionIfMissing(invoiceCollection, invoice);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add an Invoice to an array that doesn't contain it", () => {
        const invoice: IInvoice = sampleWithRequiredData;
        const invoiceCollection: IInvoice[] = [sampleWithPartialData];
        expectedResult = service.addInvoiceToCollectionIfMissing(invoiceCollection, invoice);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(invoice);
      });

      it('should add only unique Invoice to an array', () => {
        const invoiceArray: IInvoice[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const invoiceCollection: IInvoice[] = [sampleWithRequiredData];
        expectedResult = service.addInvoiceToCollectionIfMissing(invoiceCollection, ...invoiceArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept null and undefined values', () => {
        const invoice: IInvoice = sampleWithRequiredData;
        expectedResult = service.addInvoiceToCollectionIfMissing([], null, invoice, undefined);
        expect(expectedResult).toEqual([invoice]);
      });
    });

    describe('compareInvoice', () => {
      it('should return true if both entities are null', () => {
        expect(service.compareInvoice(null, null)).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 23451 };
        expect(service.compareInvoice(entity1, null)).toEqual(false);
        expect(service.compareInvoice(null, entity1)).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        expect(service.compareInvoice({ id: 23451 }, { id: 18422 })).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        expect(service.compareInvoice({ id: 23451 }, { id: 23451 })).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
