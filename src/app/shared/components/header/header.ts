import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { Language } from '../../models/language.model';

@Component({
  selector: 'crypto-header',
  imports: [TranslateModule],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeaderComponent {
  private readonly translateService = inject(TranslateService);

  public readonly currentLanguage = signal<string>('en');
  public readonly availableLanguages: Language[] = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
  ];

  public onLanguageChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const languageCode = select.value;
    this.currentLanguage.set(languageCode);
    this.translateService.use(languageCode);
  }
}
