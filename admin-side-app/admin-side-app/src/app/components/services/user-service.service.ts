import { Injectable } from '@angular/core';
import {environment} from "../../../environments/environment.development";
import {Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class UserService{

  baseUrl = environment.baseUrl;

  constructor(private http:HttpClient) { }

  public findUser(id:any):Observable<any>{
    return this.http.get(this.baseUrl+'users/'+id);
  }
}
