import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { Card } from './card';
import { CryptoCurrency } from '../../../core/models/crypto-currency.model';

describe('Card', () => {
  let component: Card;
  let fixture: ComponentFixture<Card>;
  let mockRouter: jasmine.SpyObj<Router>;
  const mockCryptoData: CryptoCurrency = {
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
  };

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    await TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [{ provide: Router, useValue: mockRouter }],
    }).compileComponents();
    fixture = TestBed.createComponent(Card);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.componentRef.setInput('crypto', mockCryptoData);
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  describe('Price Change Calculations', () => {
    it('should return true for isPositive when price change is positive', () => {
      fixture.componentRef.setInput('crypto', mockCryptoData);
      fixture.detectChanges();
      expect(component.isPositive).toBe(true);
      expect(component.isNegative).toBe(false);
    });

    it('should return true for isNegative when price change is negative', () => {
      const negativeCrypto = { ...mockCryptoData, price_change_percentage_24h: -1.5 };
      fixture.componentRef.setInput('crypto', negativeCrypto);
      fixture.detectChanges();
      expect(component.isNegative).toBe(true);
      expect(component.isPositive).toBe(false);
    });

    it('should return false for both when price change is zero', () => {
      const zeroCrypto = { ...mockCryptoData, price_change_percentage_24h: 0 };
      fixture.componentRef.setInput('crypto', zeroCrypto);
      fixture.detectChanges();
      expect(component.isPositive).toBe(false);
      expect(component.isNegative).toBe(false);
    });
  });

  describe('lastUpdated getter', () => {
    it('should return formatted time string', () => {
      fixture.componentRef.setInput('crypto', mockCryptoData);
      fixture.detectChanges();
      const result = component.lastUpdated;
      expect(result).toBeDefined();
      expect(typeof result).toBe('string');
      expect(result).toMatch(/\d{1,2}:\d{2}:\d{2}/);
    });
  });

  describe('Navigation', () => {
    it('should navigate to details when navigateToDetails is called', () => {
      fixture.componentRef.setInput('crypto', mockCryptoData);
      fixture.detectChanges();
      component.navigateToDetails();
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/crypto-list', 'bitcoin']);
    });

    it('should navigate with correct crypto id for different cryptocurrencies', () => {
      const ethereumData = { ...mockCryptoData, id: 'ethereum' };
      fixture.componentRef.setInput('crypto', ethereumData);
      fixture.detectChanges();
      component.navigateToDetails();
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/crypto-list', 'ethereum']);
    });
  });
});
