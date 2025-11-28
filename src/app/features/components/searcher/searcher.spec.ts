import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';

import { Searcher } from './searcher';
import { CryptoCurrency } from '../../../core/models/crypto-currency.model';

describe('Searcher', () => {
  let component: Searcher;
  let fixture: ComponentFixture<Searcher>;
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
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
    }).compileComponents();
    fixture = TestBed.createComponent(Searcher);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('filteredCryptoCurrencies', mockCryptos);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Search Input Event', () => {
    it('should emit search term when input value changes', () => {
      spyOn(component.searchTerm, 'emit');
      const searchValue = 'bitcoin';
      const mockEvent = {
        target: { value: searchValue },
      } as unknown as Event;
      component.onSearch(mockEvent);
      expect(component.searchTerm.emit).toHaveBeenCalledWith(searchValue);
    });

    it('should emit empty string when input is cleared', () => {
      spyOn(component.searchTerm, 'emit');
      const mockEvent = {
        target: { value: '' },
      } as unknown as Event;
      component.onSearch(mockEvent);
      expect(component.searchTerm.emit).toHaveBeenCalledWith('');
    });

    it('should handle whitespace in search term', () => {
      spyOn(component.searchTerm, 'emit');
      const searchValue = '  ethereum  ';
      const mockEvent = {
        target: { value: searchValue },
      } as unknown as Event;
      component.onSearch(mockEvent);
      expect(component.searchTerm.emit).toHaveBeenCalledWith(searchValue);
    });

    it('should handle special characters in search term', () => {
      spyOn(component.searchTerm, 'emit');
      const searchValue = 'btc-usd';
      const mockEvent = {
        target: { value: searchValue },
      } as unknown as Event;
      component.onSearch(mockEvent);
      expect(component.searchTerm.emit).toHaveBeenCalledWith(searchValue);
    });
  });

  describe('Model Input', () => {
    it('should accept filteredCryptoCurrencies model input', () => {
      const newCryptos: CryptoCurrency[] = [
        ...mockCryptos,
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
      fixture.componentRef.setInput('filteredCryptoCurrencies', newCryptos);
      fixture.detectChanges();
      expect(component.filteredCryptoCurrencies()).toEqual(newCryptos);
      expect(component.filteredCryptoCurrencies().length).toBe(2);
    });

    it('should handle empty array for filteredCryptoCurrencies', () => {
      fixture.componentRef.setInput('filteredCryptoCurrencies', []);
      fixture.detectChanges();
      expect(component.filteredCryptoCurrencies()).toEqual([]);
      expect(component.filteredCryptoCurrencies().length).toBe(0);
    });
  });

  describe('Event Target Type Safety', () => {
    it('should handle input element correctly', () => {
      spyOn(component.searchTerm, 'emit');
      const input = document.createElement('input');
      input.value = 'test-value';
      const event = { target: input } as unknown as Event;
      component.onSearch(event);
      expect(component.searchTerm.emit).toHaveBeenCalledWith('test-value');
    });
  });
});
