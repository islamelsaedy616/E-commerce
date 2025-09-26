import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AllOrdersService {
  private readonly httpClient = inject(HttpClient);
  private readonly cookieService = inject(CookieService);

  getAllOrders(id: any): Observable<any> {
    return this.httpClient.get(
      `https://ecommerce.routemisr.com/api/v1/orders/user/${id}`
    );
  }
}
