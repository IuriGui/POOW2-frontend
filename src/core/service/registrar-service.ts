import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {env} from '../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class RegistrarService {

  constructor(private http: HttpClient) {
  }


  registrarCandidato(body: any) {
    console.log(JSON.stringify(body, null, 2));
    return this.http.post<any>(env.apiUrl + "/user/register/candidate", body, { headers: { 'Content-Type': 'application/json' } })
  }


  registrarRecrutador(body: any) {
    console.log(JSON.stringify(body, null, 2));
    return this.http.post<any>(env.apiUrl + "/user/register/recruiter", body, { headers: { 'Content-Type': 'application/json' } })

  }
}
