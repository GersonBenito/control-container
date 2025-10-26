import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Endpoints } from '@feature/constant/endpoints';
import { Observable } from 'rxjs';
import { Customer as ICustomer} from '@feature/models/customer';

@Injectable({
  providedIn: 'root'
})
export class Customer {
  private readonly http = inject(HttpClient);

  private readonly CUSTOMER = Endpoints.CUSTOMER;

  setCustomer(customer: ICustomer): Observable<void> {
    return this.http.post<void>(`${this.CUSTOMER}`, customer);
  }
}
