import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Oportunidade} from '../models/oportunidade';
import {env} from '../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class OportunidadeService {

  constructor(private http: HttpClient) {
  }

  getMyOportunidades(){
    return this.http.get<Oportunidade[]>(env.apiUrl + "/opportunities/my-company")
  }

  getOportunidades(){
    return this.http.get<Oportunidade[]>(env.apiUrl + "/opportunities")
  }

  addOportunidade(body : any){
    return this.http.post<Oportunidade>(env.apiUrl + "/opportunities", body)
  }

  deleteOportunidade(id : any){
    return this.http.delete<any>(env.apiUrl + "/opportunities/" + id)
  }


  updateOportunidade(editingOpId: number, body: any) {
    return this.http.put<Oportunidade>(env.apiUrl + "/opportunities/" + editingOpId, body)
  }

  getOportunidade(id : any){
    return this.http.get<Oportunidade>(env.apiUrl + "/opportunities/" + id)
  }




}
