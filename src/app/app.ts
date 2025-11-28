import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { CryptoService } from './features/services/crypto/crypto.service';
import { PageHeaderComponent } from './shared/components/header/header';

@Component({
  selector: 'crypto-root',
  imports: [RouterOutlet, PageHeaderComponent],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  private readonly cryptoService = inject(CryptoService);
  private readonly translateService = inject(TranslateService);
  private readonly destroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    this.translateService.addLangs(['en', 'es']);
    this.translateService.use('en');
    this.cryptoService.fetchCryptoData().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }
}
