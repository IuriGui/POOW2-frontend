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
  userFromToken: Usuario | null = null

  constructor(private auth: AuthService, private userService: UserService) {
  }

  ngOnInit() {
    this.dadosUser = this.auth.getUser();
    this.userFromToken = this.auth.userFromToken(this.auth.getToken() ?? ``);

    console.log('Usuário armazenado localmente:', this.dadosUser);
    console.log('Usuário decodificado do token:', this.userFromToken);

  }

  protected logout() {
    this.auth.logout();
  }


  // protected readonly name = name;
}
