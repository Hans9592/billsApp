import { TestBed } from '@angular/core/testing';
import { BillsService, Bill } from './bills';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('BillsService', () => {
  let service: BillsService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(BillsService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load bills from API', () => {
    const mockBills: Bill[] = [
      {
        id: 1,
        description: 'Mercado',
        amount: 250000,
        date: '2026-05-11',
        category: 1,
      },
    ];

    service.loadBills();
    const req = httpTesting.expectOne('http://localhost:5000/expenses');
    expect(req.request.method).toBe('GET');
    req.flush(mockBills);
    expect(service.bills()).toEqual(mockBills);
  });
});