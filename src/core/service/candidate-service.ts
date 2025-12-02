import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {env} from '../../environment/environment';
import {Application} from '../models/application';

@Injectable({
  providedIn: 'root',
})
export class CandidateService {


  constructor(private http: HttpClient) {
  }

  inscrever(id : number){
    return this.http.post<any>(env.apiUrl + `/opportunities/${id}/apply`, {})
  }


  cancelarInscricao(id: any) {
    return this.http.delete<any>(env.apiUrl + `/me/applications/${id}`)
  }

  getAllInscricao(){
    return this.http.get<Application[]>(env.apiUrl + `/me/applications`)
  }

}
