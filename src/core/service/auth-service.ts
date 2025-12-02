import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { env } from '../../environment/environment';
import { Usuario } from '../models/usuario';
import { UserService } from './user-service';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';      // usuário completo (/me)
  private readonly TOKEN_USER = 'token_user';   // usuário do token (claims jwt)

  constructor(
    private httpClient: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private userService: UserService
  ) {}

  // ========================
  // LOGIN / LOGOUT
  // ========================

  login(email: string, senha: string) {
    return this.httpClient.post<any>(`${env.apiUrl}/login`, { email, senha });
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.TOKEN_USER);
    this.router.navigate(['/login']);
  }

  // ========================
  // TOKEN
  // ========================

  setToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);

    const user = this.userFromToken(token);
    if (user) {
      localStorage.setItem(this.TOKEN_USER, JSON.stringify(user));
    }
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLogged(): boolean {
    return !!this.getToken();
  }

  // ========================
  // USUÁRIO DO BACKEND (/me)
  // ========================

  loadUserInfo() {
    return this.userService.getProfile().pipe(
      tap(usuario => {
        localStorage.setItem(this.USER_KEY, JSON.stringify(usuario));
      })
    );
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

  // ========================
  // USUÁRIO DO TOKEN (claims)
  // ========================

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
        cid: decoded.cid ?? undefined,
      } as Usuario;

    } catch {
      return null;
    }
  }

  getUserFromToken(): Usuario | null {
    const raw = localStorage.getItem(this.TOKEN_USER);
    if (!raw) return null;

    try {
      return JSON.parse(raw) as Usuario;
    } catch {
      return null;
    }
  }

  // ========================
  // REDIRECT
  // ========================

  redirect() {
    this.route.queryParams.subscribe(params => {
      const returnUrl = params['returnUrl'] || '/home';
      this.router.navigateByUrl(returnUrl);
    });
  }
}
