import { ChangeDetectionStrategy, Component, inject, linkedSignal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

import { CryptoService } from '../../services/crypto/crypto.service';
import { Card } from '../card/card';
import { Loader } from '../../../shared/components/loader/loader';
import { ErrorHandler } from '../../../shared/components/error-handler/error-handler';
import { Searcher } from '../searcher/searcher';

@Component({
  selector: 'crypto-list',
  imports: [Card, CommonModule, Loader, ErrorHandler, Searcher, TranslateModule],
  templateUrl: './list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CryptoList {
  private readonly cryptoService = inject(CryptoService);

  public readonly isLoading = this.cryptoService.isLoading;
  public readonly errorMessage = this.cryptoService.errorMessage;

  private readonly cryptos = this.cryptoService.cryptos;
  private readonly searchTerm = signal('');

  public filteredCryptos = linkedSignal({
    source: this.cryptos,
    computation: () => {
      const term = this.searchTerm().toLowerCase();
      return this.cryptos().filter(
        (crypto) =>
          crypto.name.toLowerCase().includes(term) || crypto.symbol.toLowerCase().includes(term)
      );
    },
  });

  public onErrorRetry(): void {
    console.error('Failed to load data');
  }

  public onInputChange(searchTerm: string): void {
    this.searchTerm.set(searchTerm);
  }
}
