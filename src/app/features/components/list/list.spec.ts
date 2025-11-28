import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { signal, WritableSignal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { CryptoList } from './list';
import { CryptoService } from '../../services/crypto/crypto.service';
import { CryptoCurrency } from '../../../core/models/crypto-currency.model';

describe('CryptoList', () => {
  let component: CryptoList;
  let fixture: ComponentFixture<CryptoList>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCryptoService: {
    cryptos: WritableSignal<CryptoCurrency[]>;
    isLoading: WritableSignal<boolean>;
    errorMessage: WritableSignal<string>;
  };
  let cryptosSignal: WritableSignal<CryptoCurrency[]>;
  let isLoadingSignal: WritableSignal<boolean>;
  let errorMessageSignal: WritableSignal<string>;
  const mockCryptos: CryptoCurrency[] = [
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

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    cryptosSignal = signal(mockCryptos);
    isLoadingSignal = signal(false);
    errorMessageSignal = signal('');
    mockCryptoService = {
      cryptos: cryptosSignal,
      isLoading: isLoadingSignal,
      errorMessage: errorMessageSignal,
    };
    await TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: CryptoService, useValue: mockCryptoService },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(CryptoList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Filtered Cryptos', () => {
    it('should return all cryptos when search term is empty', () => {
      const result = component.filteredCryptos();
      expect(result).toEqual(mockCryptos);
      expect(result.length).toBe(2);
    });

    it('should filter cryptos by name (case insensitive)', () => {
      component.onInputChange('bitcoin');
      const result = component.filteredCryptos();
      expect(result.length).toBe(1);
      expect(result[0].id).toBe('bitcoin');
    });

    it('should filter cryptos by symbol (case insensitive)', () => {
      component.onInputChange('ETH');
      const result = component.filteredCryptos();
      expect(result.length).toBe(1);
      expect(result[0].symbol).toBe('eth');
    });

    it('should return empty array when no matches found', () => {
      component.onInputChange('nonexistent');
      const result = component.filteredCryptos();
      expect(result.length).toBe(0);
    });

    it('should filter with partial matches', () => {
      component.onInputChange('bit');
      const result = component.filteredCryptos();
      expect(result.length).toBe(1);
      expect(result[0].name).toBe('Bitcoin');
    });
  });

  describe('Search Input Handler', () => {
    it('should update search term when onInputChange is called', () => {
      const searchTerm = 'ethereum';
      component.onInputChange(searchTerm);
      const filteredResult = component.filteredCryptos();
      expect(filteredResult.length).toBe(1);
      expect(filteredResult[0].name).toBe('Ethereum');
    });

    it('should clear filters when empty string is passed', () => {
      component.onInputChange('bitcoin');
      expect(component.filteredCryptos().length).toBe(1);
      component.onInputChange('');
      expect(component.filteredCryptos().length).toBe(2);
    });
  });

  describe('Service Integration', () => {
    it('should expose loading state from crypto service', () => {
      isLoadingSignal.set(true);
      expect(component.isLoading()).toBe(true);
    });

    it('should expose error message from crypto service', () => {
      const errorMsg = 'Network error';
      errorMessageSignal.set(errorMsg);
      expect(component.errorMessage()).toBe(errorMsg);
    });
  });

  describe('Error Handling', () => {
    it('should log error when onErrorRetry is called', () => {
      spyOn(console, 'error');
      component.onErrorRetry();
      expect(console.error).toHaveBeenCalledWith('Failed to load data');
    });
  });
});
