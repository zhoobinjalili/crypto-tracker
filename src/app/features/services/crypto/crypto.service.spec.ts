import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { CryptoService } from './crypto.service';
import { CryptoCurrency } from '../../../core/models/crypto-currency.model';
import { CryptoApiService } from '../../../core/services';

describe('CryptoService', () => {
  let service: CryptoService;
  let mockCryptoApiService: jasmine.SpyObj<CryptoApiService>;
  const mockCryptoData: CryptoCurrency[] = [
    {
      id: 'bitcoin',
      symbol: 'btc',
      name: 'Bitcoin',
      image: 'https://test.com/bitcoin.png',
      current_price: 45000,
      market_cap: 850000000000,
      price_change_percentage_24h: 2.5,
      high_24h: 46000,
      low_24h: 44000,
      total_volume: 25000000000,
      last_updated: '2023-01-01T12:00:00.000Z',
    },
    {
      id: 'ethereum',
      symbol: 'eth',
      name: 'Ethereum',
      image: 'https://test.com/ethereum.png',
      current_price: 3200,
      market_cap: 380000000000,
      price_change_percentage_24h: -1.2,
      high_24h: 3250,
      low_24h: 3150,
      total_volume: 15000000000,
      last_updated: '2023-01-01T12:00:00.000Z',
    },
  ];

  beforeEach(() => {
    mockCryptoApiService = jasmine.createSpyObj('CryptoApiService', ['getCryptoData']);
    TestBed.configureTestingModule({
      providers: [CryptoService, { provide: CryptoApiService, useValue: mockCryptoApiService }],
    });
    service = TestBed.inject(CryptoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('Initial State', () => {
    it('should initialize with empty crypto data', () => {
      expect(service.cryptos()).toEqual([]);
    });

    it('should initialize with loading as false', () => {
      expect(service.isLoading()).toBe(false);
    });

    it('should initialize with no error message', () => {
      expect(service.errorMessage()).toBeNull();
    });
  });

  describe('fetchCryptoData', () => {
    it('should fetch and set crypto data successfully', (done) => {
      mockCryptoApiService.getCryptoData.and.returnValue(of(mockCryptoData));
      service.fetchCryptoData().subscribe(() => {
        expect(service.cryptos()).toEqual(mockCryptoData);
        expect(service.isLoading()).toBe(true);
        expect(service.errorMessage()).toBeNull();
        done();
      });
    });

    it('should set loading to true during fetch', () => {
      mockCryptoApiService.getCryptoData.and.returnValue(of(mockCryptoData));
      service.fetchCryptoData().subscribe();
      expect(service.isLoading()).toBe(true);
    });

    it('should handle API errors correctly', (done) => {
      mockCryptoApiService.getCryptoData.and.returnValue(
        throwError(() => new Error('Custom error'))
      );
      service.fetchCryptoData().subscribe({
        complete: () => {
          expect(service.errorMessage()).toBe('Custom error');
          expect(service.isLoading()).toBe(false);
          expect(service.cryptos()).toEqual([]);
          done();
        },
      });
    });

    it('should call crypto API service', () => {
      mockCryptoApiService.getCryptoData.and.returnValue(of(mockCryptoData));
      service.fetchCryptoData().subscribe();
      expect(mockCryptoApiService.getCryptoData).toHaveBeenCalled();
    });
  });

  describe('getCryptoById', () => {
    beforeEach(() => {
      mockCryptoApiService.getCryptoData.and.returnValue(of(mockCryptoData));
      service.fetchCryptoData().subscribe();
    });

    it('should return crypto when valid id is provided', () => {
      const result = service.getCryptoById('bitcoin');
      expect(result).toEqual(mockCryptoData[0]);
      expect(result?.name).toBe('Bitcoin');
    });

    it('should return undefined when crypto not found', () => {
      const result = service.getCryptoById('nonexistent');
      expect(result).toBeUndefined();
    });

    it('should return undefined when empty string is provided', () => {
      const result = service.getCryptoById('');
      expect(result).toBeUndefined();
    });

    it('should be case sensitive for crypto id', () => {
      const result = service.getCryptoById('BITCOIN');
      expect(result).toBeUndefined();
    });

    it('should return correct crypto for different ids', () => {
      const bitcoin = service.getCryptoById('bitcoin');
      const ethereum = service.getCryptoById('ethereum');
      expect(bitcoin?.symbol).toBe('btc');
      expect(ethereum?.symbol).toBe('eth');
    });
  });

  describe('Signal Readonly Properties', () => {
    it('should expose readonly signals', () => {
      expect(typeof service.cryptos).toBe('function');
      expect(typeof service.isLoading).toBe('function');
      expect(typeof service.errorMessage).toBe('function');
    });
  });
});
