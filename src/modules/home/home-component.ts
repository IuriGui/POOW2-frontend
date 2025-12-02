import { Component } from '@angular/core';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {MatToolbar, MatToolbarModule} from '@angular/material/toolbar';
import {RouterLink, RouterOutlet} from '@angular/router';
import {AuthService} from '../../core/service/auth-service';
import {Usuario} from '../../core/models/usuario';
import {UserService} from '../../core/service/user-service';
import {MatButton, MatButtonModule} from '@angular/material/button';
import {MatMenu, MatMenuModule} from '@angular/material/menu';
import {Perfil} from '../../core/models/perfil';

@Component({
  selector: 'app-home-component',
  imports: [MatIcon, MatToolbar, RouterOutlet, MatIconModule, MatButtonModule, MatToolbarModule, MatMenuModule, MatButtonModule, RouterLink],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {

  dadosUser: Perfil | null = null;
  userFromToken: Usuario | null = null;

  constructor(private auth: AuthService, private userService: UserService) {}

  ngOnInit() {
    // usuário do token (sempre disponível)
    this.userFromToken = this.auth.getUserFromToken();

    // usuário completo (precisa do /me)
    this.auth.loadUserInfo().subscribe({
      next: () => {
        this.dadosUser = this.auth.getUser();
        console.log("Perfil carregado:", this.dadosUser);
      },
      error: err => console.error("Erro ao carregar perfil:", err)
    });
  }

  logout() {
    this.auth.logout();
  }
}
