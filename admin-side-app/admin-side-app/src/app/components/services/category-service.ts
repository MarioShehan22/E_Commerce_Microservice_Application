import { Injectable } from '@angular/core';
import {environment} from "../../../environments/environment.development";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class CategoryService{
  baseUrl = environment.baseUrl;
  constructor(private http:HttpClient) { }

  public saveCategory(category:any):Observable<any>{
    return this.http.post(this.baseUrl+'categories/create',{
      category:category
    })
  }

  public loadData(page:any,size:any):Observable<any>{
    return this.http.get(this.baseUrl+'categories/find-all?page='+page+'&size='+size)
  }

}
