import { inject, Injectable, signal } from '@angular/core';
import { catchError, delay, EMPTY, finalize, map, Observable } from 'rxjs';

import { CryptoCurrency } from '../../../core/models/crypto-currency.model';
import { CryptoApiService } from '../../../core/services';

@Injectable({
  providedIn: 'root',
})
export class CryptoService {
  private readonly cryptoApiService = inject(CryptoApiService);

  readonly #cryptoData = signal<CryptoCurrency[]>([]);
  readonly #loading = signal<boolean>(false);
  readonly #error = signal<string | null>(null);

  public readonly cryptos = this.#cryptoData.asReadonly();
  public readonly isLoading = this.#loading.asReadonly();
  public readonly errorMessage = this.#error.asReadonly();

  public fetchCryptoData(): Observable<void> {
    return this.cryptoApiService.getCryptoData().pipe(
      map((data) => {
        this.#loading.set(true);
        this.#cryptoData.set(data);
      }),
      catchError((error) => {
        this.#loading.set(false);
        this.#error.set(error.message);
        return EMPTY;
      }),
      delay(3000),
      finalize(() => this.#loading.set(false))
    );
  }

  public getCryptoById(id: string): CryptoCurrency | undefined {
    return this.#cryptoData().find((crypto) => crypto.id === id);
  }
}
