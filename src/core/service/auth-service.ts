import { Injectable } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {env} from '../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';

  constructor(private httpClient: HttpClient, private router: Router, private route: ActivatedRoute) {
  }

  login(email: string, senha: string) {
    return this.httpClient.post<any>(env.apiUrl + "/login", {email, senha});
  }



}
