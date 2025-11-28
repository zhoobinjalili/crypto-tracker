import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { CryptoApiService } from './crypto-api.service';
import { CryptoCurrency } from '../../models/crypto-currency.model';
import { environment } from '../../../../environments/environment';

describe('CryptoApiService', () => {
  let service: CryptoApiService;
  let httpMock: HttpTestingController;
  const apiUrlWithParams = `${environment.baseUrl}/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false`;
  const mockCryptoData: CryptoCurrency[] = [
    {
      id: 'bitcoin',
      symbol: 'btc',
      name: 'Bitcoin',
      image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
      current_price: 45000,
      market_cap: 850000000000,
      price_change_percentage_24h: 2.5,
      high_24h: 46000,
      low_24h: 44000,
      total_volume: 25000000000,
      last_updated: '2023-01-01T12:00:00.000Z',
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CryptoApiService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CryptoApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return crypto data on successful API call', () => {
    service.getCryptoData().subscribe((data) => {
      expect(data).toEqual(mockCryptoData);
      expect(data.length).toBe(1);
      expect(data[0].id).toBe('bitcoin');
    });
    const req = httpMock.expectOne(apiUrlWithParams);
    expect(req.request.method).toBe('GET');
    req.flush(mockCryptoData);
  });

  it('should throw error on API failure', () => {
    service.getCryptoData().subscribe({
      next: () => fail('Expected error, but got data'),
      error: (error) => {
        expect(error).toBeInstanceOf(Error);
        expect(error.message).toBe('Failed to fetch data');
      },
    });
    const req = httpMock.expectOne(apiUrlWithParams);
    req.error(new ProgressEvent('Network error'), {
      status: 500,
      statusText: 'Internal Server Error',
    });
  });

  it('should use correct API endpoint and parameters', () => {
    service.getCryptoData().subscribe();
    const req = httpMock.expectOne(apiUrlWithParams);
    expect(req.request.url).toBe(`${environment.baseUrl}/api/v3/coins/markets`);
    expect(req.request.params.get('vs_currency')).toBe('usd');
    expect(req.request.params.get('per_page')).toBe('50');
    req.flush(mockCryptoData);
  });

  it('should use environment-based API URL', () => {
    service.getCryptoData().subscribe();
    const req = httpMock.expectOne(apiUrlWithParams);
    expect(req.request.url).toContain(environment.baseUrl);
    expect(environment.baseUrl).toBeDefined();
    req.flush(mockCryptoData);
  });
});
