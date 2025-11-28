import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';

import { ErrorHandler } from './error-handler';

describe('ErrorHandler', () => {
  let component: ErrorHandler;
  let fixture: ComponentFixture<ErrorHandler>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
    }).compileComponents();
    fixture = TestBed.createComponent(ErrorHandler);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display error message', () => {
    const errorMessage = 'Network connection failed';
    fixture.componentRef.setInput('errorMessage', errorMessage);
    fixture.detectChanges();
    const errorParagraph = fixture.debugElement.query(By.css('p'));
    expect(errorParagraph.nativeElement.textContent.trim()).toBe(errorMessage);
  });

  it('should emit retry event when retry button is clicked', () => {
    fixture.componentRef.setInput('errorMessage', 'Test error');
    spyOn(component.retry, 'emit');
    const retryButton = fixture.debugElement.query(By.css('button'));
    retryButton.nativeElement.click();
    expect(component.retry.emit).toHaveBeenCalled();
  });

  it('should call onRetry method when retry button is clicked', () => {
    fixture.componentRef.setInput('errorMessage', 'Test error');
    spyOn(component, 'onRetry');
    const retryButton = fixture.debugElement.query(By.css('button'));
    retryButton.nativeElement.click();
    expect(component.onRetry).toHaveBeenCalled();
  });

  it('should render alert with proper CSS classes', () => {
    fixture.componentRef.setInput('errorMessage', 'Test error');
    fixture.detectChanges();
    const alertDiv = fixture.debugElement.query(By.css('.alert'));
    expect(alertDiv.nativeElement.classList).toContain('alert-danger');
    expect(alertDiv.nativeElement.classList).toContain('text-center');
  });

  it('should render retry button with proper styling', () => {
    fixture.componentRef.setInput('errorMessage', 'Test error');
    fixture.detectChanges();
    const retryButton = fixture.debugElement.query(By.css('button'));
    expect(retryButton.nativeElement.classList).toContain('btn');
    expect(retryButton.nativeElement.classList).toContain('btn-warning');
  });
});
