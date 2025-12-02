import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ActivatedRoute, Router} from '@angular/router';
import {AreaDeTrabalho} from '../models/areaDeTrabalho';
import {env} from '../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class AreaService {


  constructor(private httpClient: HttpClient) {
  }

  getAllAreas(){
    return this.httpClient.get<AreaDeTrabalho[]>(env.apiUrl + "/job-areas")
  }


}
