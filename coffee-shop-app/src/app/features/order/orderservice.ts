import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = environment.orderApiUrl;

  constructor(private http: HttpClient) {}

  getOrders() {
    return this.http.get(this.apiUrl);
  }

  updateOrderStatus(id: number, status: string) {
    return this.http.put(`${this.apiUrl}/${id}`, { status });
  }
}