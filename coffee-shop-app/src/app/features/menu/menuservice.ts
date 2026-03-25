import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../../Product';
import { environment } from '../../../environment';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  private apiUrl = environment.productApiUrl;

  constructor(private http: HttpClient) {}

  getAll() {
  return this.http.get<Product[]>('/api/products');
}

  add(product: any) {
    return this.http.post(this.apiUrl, product);
  }

  update(id: number, product: any) {
    return this.http.put(`${this.apiUrl}/${id}`, product);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}