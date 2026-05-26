import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ListParams, ListResponse, SubaccountDetail } from './subaccount.types';

@Injectable({ providedIn: 'root' })
export class SubaccountService {
  private http = inject(HttpClient);

  list(params: ListParams = {}): Observable<ListResponse> {
    let httpParams = new HttpParams();
    if (params.state) httpParams = httpParams.set('state', params.state);
    if (params.region) httpParams = httpParams.set('region', params.region);
    return this.http.get<ListResponse>('/api/subaccounts', { params: httpParams });
  }

  get(id: string): Observable<SubaccountDetail> {
    return this.http.get<SubaccountDetail>(`/api/subaccounts/${id}`);
  }
}
