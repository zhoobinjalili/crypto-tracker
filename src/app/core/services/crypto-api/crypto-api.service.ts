import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable } from 'rxjs';

import { CryptoCurrency } from '../../models/crypto-currency.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CryptoApiService {
  private readonly http = inject(HttpClient);

  readonly #apiUrl = `${environment.baseUrl}/api/v3/coins/markets`;

  public getCryptoData(): Observable<CryptoCurrency[]> {
    return this.http
      .get<CryptoCurrency[]>(this.#apiUrl, {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: 50,
          page: 1,
          sparkline: false,
        },
      })
      .pipe(
        catchError(() => {
          throw new Error('Failed to fetch data');
        })
      );
  }
}
