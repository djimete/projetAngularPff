import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Demande} from '../models';

@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  constructor(private  httpClient:HttpClient) { }

  listeDemandes():Observable<Demande[]>{
    const  url='http://localhost:8084/api/demandes';
     return  this.httpClient.get<Demande[]>(url)
  }
}
