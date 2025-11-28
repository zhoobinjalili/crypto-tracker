import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { CryptoDetail } from './detail';
import { CryptoService } from '../../services/crypto/crypto.service';
import { CryptoCurrency } from '../../../core/models/crypto-currency.model';

describe('CryptoDetail', () => {
  let component: CryptoDetail;
  let fixture: ComponentFixture<CryptoDetail>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCryptoService: jasmine.SpyObj<CryptoService>;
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
    mockCryptoService = jasmine.createSpyObj('CryptoService', ['getCryptoById']);
    await TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: CryptoService, useValue: mockCryptoService },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(CryptoDetail);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.componentRef.setInput('id', 'bitcoin');
    mockCryptoService.getCryptoById.and.returnValue(mockCryptoData);
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should set crypto data when valid id is provided and data exists', () => {
      fixture.componentRef.setInput('id', 'bitcoin');
      mockCryptoService.getCryptoById.and.returnValue(mockCryptoData);
      fixture.detectChanges();
      expect(mockCryptoService.getCryptoById).toHaveBeenCalledWith('bitcoin');
      expect(component.crypto()).toEqual(mockCryptoData);
    });

    it('should set crypto to null when valid id is provided but data not found', () => {
      fixture.componentRef.setInput('id', 'unknown-crypto');
      mockCryptoService.getCryptoById.and.returnValue(undefined);
      fixture.detectChanges();
      expect(mockCryptoService.getCryptoById).toHaveBeenCalledWith('unknown-crypto');
      expect(component.crypto()).toBeNull();
    });

    it('should navigate to root when no id is provided', () => {
      fixture.componentRef.setInput('id', '');
      fixture.detectChanges();
      expect(mockRouter.navigate).toHaveBeenCalledWith(['']);
      expect(mockCryptoService.getCryptoById).not.toHaveBeenCalled();
    });

    it('should navigate to root when id is null', () => {
      fixture.componentRef.setInput('id', null);
      fixture.detectChanges();
      expect(mockRouter.navigate).toHaveBeenCalledWith(['']);
    });
  });

  describe('goBack', () => {
    it('should navigate to root when goBack is called', () => {
      fixture.componentRef.setInput('id', 'bitcoin');
      mockCryptoService.getCryptoById.and.returnValue(mockCryptoData);
      fixture.detectChanges();
      component.goBack();
      expect(mockRouter.navigate).toHaveBeenCalledWith(['']);
    });
  });

  describe('crypto signal', () => {
    it('should initialize crypto signal as null', () => {
      const initialValue = component.crypto();
      expect(initialValue).toBeNull();
    });

    it('should update crypto signal when valid data is found', () => {
      fixture.componentRef.setInput('id', 'bitcoin');
      mockCryptoService.getCryptoById.and.returnValue(mockCryptoData);
      fixture.detectChanges();
      expect(component.crypto()).toEqual(mockCryptoData);
    });
  });
});
