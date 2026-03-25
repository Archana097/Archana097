import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../../Product';
import { environment } from '../../../environment';

@Injectable({
  providedIn: 'root',
})

export class Auth {
  
 
constructor(private http: HttpClient) {}
private apiUrl = environment.identityApiUrl;

  
  register(data: any) {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  login(data: any) {
    return this.http.post<any>(`${this.apiUrl}/login`, data);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }



}
