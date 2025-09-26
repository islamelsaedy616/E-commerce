import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductDetailService {
  private readonly httpClient = inject(HttpClient);

  getSpecificProduct(id:string | null): Observable<any> {
    return this.httpClient.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
  }
}
