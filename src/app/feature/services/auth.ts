import { HttpClient, HttpContext, HttpContextToken } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '@feature/models/user';
import { Endpoints } from '@feature/constant/endpoints';
import { Observable } from 'rxjs';

export const SKIP_AUTH = new HttpContextToken<boolean>(() => false);

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly LOGIN = Endpoints.LOGIN
  
  login(user: User): Observable<{token: string}> {
    return this.http.post<{token: string}>(this.LOGIN, user, {
      context: new HttpContext().set(SKIP_AUTH, true)
    });
  }
}
