import { Component, input, inject, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { CryptoCurrency } from '../../../core/models/crypto-currency.model';

@Component({
  selector: 'crypto-card',
  templateUrl: './card.html',
  styleUrl: './card.scss',
  imports: [TranslateModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {
  private readonly router = inject(Router);
  public readonly crypto = input.required<CryptoCurrency>();

  public get isPositive(): boolean {
    return this.crypto().price_change_percentage_24h > 0;
  }

  public get isNegative(): boolean {
    return this.crypto().price_change_percentage_24h < 0;
  }

  public get lastUpdated(): string {
    return new Date(this.crypto().last_updated).toLocaleTimeString();
  }

  public navigateToDetails(): void {
    this.router.navigate(['/crypto-list', this.crypto().id]);
  }
}
