import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'crypto-error-handler',
  imports: [TranslateModule],
  templateUrl: './error-handler.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorHandler {
  public readonly errorMessage = input.required();
  public readonly retry = output();

  public onRetry(): void {
    this.retry.emit();
  }
}
