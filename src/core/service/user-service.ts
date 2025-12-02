import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Usuario} from '../models/usuario';
import {env} from '../../environment/environment';
import {Observable} from 'rxjs';
import {Perfil} from '../models/perfil';
import {FormGroup} from '@angular/forms';
import {Address} from '../models/auxiliares/address';
import {Experiences} from '../models/auxiliares/experiences';
import {AcademicHistory} from '../models/auxiliares/academic-history';

@Injectable({
  providedIn: 'root',
})
export class UserService {


  constructor(private http: HttpClient) {
  }

  getProfile(): Observable<Perfil>{
     return this.http.get<Perfil>(env.apiUrl + '/me/profile');
  }

  addFormacao(body : any){
    return this.http.post<any>(env.apiUrl + "/me/profile/academic", body, { headers: { 'Content-Type': 'application/json' } })

  }


  addExp(body: any) {
    return this.http.post<any>(env.apiUrl + "/me/profile/experience", body, { headers: { 'Content-Type': 'application/json' } })
  }

  delExp(id: any) {
    console.log("hmmm")
    return this.http.delete<any>(env.apiUrl + "/me/profile/experience/" + id)
  }

  delAcad(id: any) {
    return this.http.delete<any>(env.apiUrl + "/me/profile/academic/" + id)
  }

  delAddress(id: any) {
    return this.http.delete<any>(env.apiUrl + "/me/profile/address/" + id)
  }

  updateAddress(editingAddressId: number, body: any) {
    console.log("Id" + editingAddressId)
      return this.http.put<Address>(env.apiUrl + "/me/profile/address/" + editingAddressId, body)
  }

  addAddress(body: any) {
    return this.http.post<any>(env.apiUrl + "/me/profile/address", body, { headers: { 'Content-Type': 'application/json' } })
  }

  updateExperience(editingExpId: number, body: any) {
    return this.http.put<Experiences>(env.apiUrl + "/me/profile/experience/" + editingExpId, body)
  }

  updateAcad(editingAcadId: any, body: any) {
    return this.http.put<AcademicHistory>(env.apiUrl + "/me/profile/academic/" + editingAcadId, body)
  }

  updateInfo(body: any) {
    return this.http.put<any>(env.apiUrl + "/me/profile", body)
  }
}
