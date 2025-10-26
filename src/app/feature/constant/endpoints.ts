import { environment } from "environments/environment";

export class Endpoints {
  static get LOGIN() {
    return `${environment.baseUrl}/auth/login`;
  }

  static get CUSTOMER() {
    return 'http://localhost:8080/customer'
  }
}