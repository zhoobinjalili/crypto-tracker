import { Component, inject, signal, OnInit, ChangeDetectionStrategy, input } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

import { CryptoCurrency } from '../../../core/models/crypto-currency.model';
import { CryptoService } from '../../services/crypto/crypto.service';

@Component({
  selector: 'crypto-detail',
  imports: [CommonModule, TranslateModule],
  templateUrl: './detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CryptoDetail implements OnInit {
  public readonly id = input.required<string>();

  private readonly router = inject(Router);
  private readonly cryptoService = inject(CryptoService);

  public readonly crypto = signal<CryptoCurrency | null>(null);

  ngOnInit(): void {
    if (this.id()) {
      this.crypto.set(this.cryptoService.getCryptoById(this.id()) ?? null);
    } else {
      this.router.navigate(['']);
    }
  }

  goBack(): void {
    this.router.navigate(['']);
  }
}
