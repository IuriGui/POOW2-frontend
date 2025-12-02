import { Injectable } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {env} from '../../environment/environment';
import {Usuario} from '../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';
  private readonly USERNAME = 'username'

  constructor(private httpClient: HttpClient, private router: Router, private route: ActivatedRoute) {
  }

  login(email: string, senha: string) {
    return this.httpClient.post<any>(env.apiUrl + "/login", {email, senha});
  }
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.router.navigate(['/login']);
  }

  setToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
    const user = this.userFromToken(token);
    if (user) {
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    }
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLogged(): boolean {
    return !!this.getToken();
  }


  loadUserInfo() {
    const token = this.getToken();

    this.httpClient.get<Usuario>(`${env.apiUrl}/me/profile`)
      .subscribe({
      next: usuario => {
        localStorage.setItem(this.USER_KEY, JSON.stringify(usuario));
      },
      error: err => console.error("Erro ao carregar /me:", err)
    });
  }


  getUser(): Usuario | null {
    const raw = localStorage.getItem(this.USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Usuario;
    } catch {
      return null;
    }
  }

   userFromToken(token: string): Usuario | null {
    try {
      const payload = token.split('.')[1];
      if (!payload) return null;

      const decoded = JSON.parse(atob(payload));
      console.log('Decoded JWT payload:', decoded);

      return {
        uuid: decoded.uid ?? undefined,
        email: decoded.sub ?? undefined,
        nome: undefined,
        role: decoded.role ?? undefined,
        pid: decoded.pid ?? undefined,
        cid: decoded.cid ?? undefined
      } as Usuario;

    } catch (e) {
      return null;
    }
  }





  redirect() {
    this.route.queryParams.subscribe(params => {
      const returnUrl = params['returnUrl'] || '/home';
      this.router.navigateByUrl(returnUrl);
    });
  }



}
