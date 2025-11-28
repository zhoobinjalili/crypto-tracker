import { TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { App } from './app';
import { CryptoService } from './features/services/crypto/crypto.service';

describe('App', () => {
  let cryptoService: jasmine.SpyObj<CryptoService>;
  let translateService: TranslateService;

  beforeEach(async () => {
    const cryptoServiceSpy = jasmine.createSpyObj('CryptoService', ['fetchCryptoData']);
    await TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [provideRouter([]), { provide: CryptoService, useValue: cryptoServiceSpy }],
    }).compileComponents();

    cryptoService = TestBed.inject(CryptoService) as jasmine.SpyObj<CryptoService>;
    translateService = TestBed.inject(TranslateService);
    cryptoService.fetchCryptoData.and.returnValue(of(undefined));
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should initialize translate service with languages on ngOnInit', () => {
    spyOn(translateService, 'addLangs');
    spyOn(translateService, 'use');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(translateService.addLangs).toHaveBeenCalledWith(['en', 'es']);
    expect(translateService.use).toHaveBeenCalledWith('en');
  });

  it('should call crypto service to fetch data on ngOnInit', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(cryptoService.fetchCryptoData).toHaveBeenCalled();
  });
});
