import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';

import { Loader } from './loader';

describe('Loader', () => {
  let component: Loader;
  let fixture: ComponentFixture<Loader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
    }).compileComponents();
    fixture = TestBed.createComponent(Loader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render spinner with proper Bootstrap classes', () => {
    const spinnerElement = fixture.debugElement.query(By.css('.spinner-border'));
    expect(spinnerElement).toBeTruthy();
    expect(spinnerElement.nativeElement.classList).toContain('spinner-border');
    expect(spinnerElement.nativeElement.classList).toContain('text-warning');
  });

  it('should have proper accessibility attributes on spinner', () => {
    const spinnerElement = fixture.debugElement.query(By.css('.spinner-border'));
    expect(spinnerElement.nativeElement.getAttribute('role')).toBe('status');
  });

  it('should render loading text with translation pipe', () => {
    const loadingText = fixture.debugElement.query(By.css('p'));
    expect(loadingText).toBeTruthy();
    expect(loadingText.nativeElement.textContent).toContain('...');
  });

  it('should have proper container styling', () => {
    const containerDiv = fixture.debugElement.query(By.css('.col-12'));
    expect(containerDiv).toBeTruthy();
    expect(containerDiv.nativeElement.classList).toContain('col-12');
    expect(containerDiv.nativeElement.classList).toContain('text-center');
  });

  it('should have proper margin styling on loading text', () => {
    const loadingText = fixture.debugElement.query(By.css('p'));
    expect(loadingText.nativeElement.classList).toContain('mt-2');
  });
});
