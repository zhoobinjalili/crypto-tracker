import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TranslationObject } from '@ngx-translate/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TranslateLoaderService {
  private readonly http = inject(HttpClient);

  public getTranslation(lang: string): Observable<TranslationObject> {
    return this.http.get<TranslationObject>(`/assets/i18n/${lang}.json`);
  }
}
