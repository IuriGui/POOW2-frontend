import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Application} from '../models/application';
import {env} from '../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class RecruiterService {


  constructor(private http: HttpClient) {
  }


  getInscricoesVaga(id : any){
    return this.http.get<Application[]>(env.apiUrl + `/opportunities/${id}/applications`);
  }

  updateStatus(applicationId: number, status: string) {

    return this.http.put(
      `${env.apiUrl}/applications/${applicationId}/status`,
      { status }
    );
  }



}
