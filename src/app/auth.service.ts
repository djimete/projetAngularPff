import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Logger} from '@angular/compiler-cli';
import {AuthRequest, AuthResponse} from './models';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private httpClient:HttpClient) { }


  connexion(request:AuthRequest):Observable<AuthResponse>{
    const header= new HttpHeaders({"Content-Type":"application/json"});
    const url="http://localhost:8084/api/auth/login"
    return this.httpClient.post<AuthResponse>(url,request);

  }
}
