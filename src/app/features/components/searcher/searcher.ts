import { ChangeDetectionStrategy, Component, model, output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { CryptoCurrency } from '../../../core/models/crypto-currency.model';

@Component({
  selector: 'crypto-searcher',
  imports: [TranslateModule],
  templateUrl: './searcher.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Searcher {
  public readonly searchTerm = output<string>();
  public readonly filteredCryptoCurrencies = model.required<CryptoCurrency[]>();

  public onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.emit(input.value);
  }
}
