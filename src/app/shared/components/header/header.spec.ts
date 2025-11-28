import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';

import { PageHeaderComponent } from './header';

describe('PageHeaderComponent', () => {
  let component: PageHeaderComponent;
  let fixture: ComponentFixture<PageHeaderComponent>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(PageHeaderComponent);
    component = fixture.componentInstance;
    translateService = TestBed.inject(TranslateService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default language', () => {
    expect(component.currentLanguage()).toBe('en');
  });

  it('should have available languages', () => {
    expect(component.availableLanguages).toEqual([
      { code: 'en', name: 'English' },
      { code: 'es', name: 'Español' },
    ]);
  });

  it('should render language options in select', () => {
    const selectElement = fixture.debugElement.query(By.css('select'));
    const options = selectElement.queryAll(By.css('option'));
    expect(options.length).toBe(2);
    expect(options[0].nativeElement.value).toBe('en');
    expect(options[0].nativeElement.textContent).toBe('English');
    expect(options[1].nativeElement.value).toBe('es');
    expect(options[1].nativeElement.textContent).toBe('Español');
  });

  it('should update current language when select value changes', () => {
    const selectElement = fixture.debugElement.query(By.css('select')).nativeElement;
    selectElement.value = 'es';
    selectElement.dispatchEvent(new Event('change'));
    expect(component.currentLanguage()).toBe('es');
  });

  it('should call translateService.use when language changes', () => {
    spyOn(translateService, 'use');
    const selectElement = fixture.debugElement.query(By.css('select')).nativeElement;
    selectElement.value = 'es';
    selectElement.dispatchEvent(new Event('change'));
    expect(translateService.use).toHaveBeenCalledWith('es');
  });

  it('should have proper CSS classes on header', () => {
    const headerElement = fixture.debugElement.query(By.css('header'));
    expect(headerElement.nativeElement.classList).toContain('d-flex');
    expect(headerElement.nativeElement.classList).toContain('justify-content-between');
    expect(headerElement.nativeElement.classList).toContain('align-items-center');
  });

  it('should render select with current language value', () => {
    component.currentLanguage.set('es');
    fixture.detectChanges();
    const selectElement = fixture.debugElement.query(By.css('select')).nativeElement;
    expect(selectElement.value).toBe('es');
  });

  it('should have proper form select classes', () => {
    const selectElement = fixture.debugElement.query(By.css('select'));
    expect(selectElement.nativeElement.classList).toContain('form-select');
    expect(selectElement.nativeElement.classList).toContain('form-select-sm');
  });
});
