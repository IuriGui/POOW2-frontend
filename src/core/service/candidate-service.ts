import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {env} from '../../environment/environment';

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
    console.log(id)
    return this.http.delete<any>(env.apiUrl + `/me/applications/${id}`)
  }
}
