import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class QrService {
  private api = 'http://localhost:5211/api/qr/generate';

  constructor(private http: HttpClient) {}

  generateQr(text: string): Observable<any> {
    return this.http.post<any>(this.api, { text });
  }
}
