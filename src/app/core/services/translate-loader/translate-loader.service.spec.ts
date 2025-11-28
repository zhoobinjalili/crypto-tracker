import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { TranslateLoaderService } from './translate-loader.service';

describe('TranslateLoaderService', () => {
  let service: TranslateLoaderService;
  let httpMock: HttpTestingController;
  const mockTranslationData = {
    welcome: 'Welcome',
    loading: 'Loading...',
    error: 'An error occurred',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TranslateLoaderService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TranslateLoaderService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load translation file for given language', () => {
    const language = 'en';
    service.getTranslation(language).subscribe((data) => {
      expect(data).toEqual(mockTranslationData);
      expect(Object.keys(data)).toContain('welcome');
    });
    const req = httpMock.expectOne(`/assets/i18n/${language}.json`);
    expect(req.request.method).toBe('GET');
    req.flush(mockTranslationData);
  });

  it('should handle different language codes', () => {
    const language = 'es';
    service.getTranslation(language).subscribe((data) => {
      expect(data).toEqual(mockTranslationData);
    });
    const req = httpMock.expectOne(`/assets/i18n/${language}.json`);
    expect(req.request.method).toBe('GET');
    req.flush(mockTranslationData);
  });

  it('should handle HTTP errors when translation file is not found', () => {
    const language = 'invalid';
    service.getTranslation(language).subscribe({
      next: () => fail('Intentional failure!'),
      error: (error) => {
        expect(error.status).toBe(404);
        expect(error.statusText).toBe('Not Found');
      },
    });
    const req = httpMock.expectOne(`/assets/i18n/${language}.json`);
    req.error(new ProgressEvent('Network error'), {
      status: 404,
      statusText: 'Not Found',
    });
  });

  it('should construct correct asset path for translation files', () => {
    const language = 'es';
    service.getTranslation(language).subscribe();
    const req = httpMock.expectOne(`/assets/i18n/${language}.json`);
    expect(req.request.url).toBe(`/assets/i18n/${language}.json`);
    req.flush(mockTranslationData);
  });
});
