import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Blog } from './blog';
@Injectable({
 providedIn: 'root'
})
export class BlogService {
 private apiURL = "http://localhost:3000";
  constructor(private httpClient: HttpClient) { }

 getAll(): Observable<Blog[]> {
 return this.httpClient.get<Blog[]>(this.apiURL + '/blogs/')
 }

 create(blog:Blog): Observable<Blog> {
 return this.httpClient.post<Blog>(this.apiURL + '/insert', blog)
 }

 find(id:string): Observable<Blog> {
 return this.httpClient.get<Blog>(this.apiURL + '/view/' + id)
 }

 update(id:string, blog:Blog): Observable<Blog> {
 return this.httpClient.put<Blog>(this.apiURL + '/edit/' + id, blog)
 }
delete(id:string){
 return this.httpClient.delete(this.apiURL + '/delete/' + id)
 }
}
