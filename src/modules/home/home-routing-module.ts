import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {HomeComponent} from './home-component';
import {DashboardComponent} from './dashboard/dashboard-component';
import {PerfilComponent} from './perfil-component/perfil-component';
import {homeGuard} from '../../core/security/home-guard';
import {OportunidadeDetalheComponent} from './oportunidade-detalhe/oportunidade-detalhe-component';
import {InscricoesCompoenent} from './inscricoes-compoenent/inscricoes-compoenent';


const routes: Routes = [
  {path: '', component: HomeComponent, canActivate: [homeGuard] ,children:
      [
        {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
        {path: 'dashboard', component: DashboardComponent},
        {path: 'perfil', component:PerfilComponent},
        {path: 'oportunidade/:id', component: OportunidadeDetalheComponent },
        {path: `inscricoes`, component: InscricoesCompoenent},
        {path: `inscricoes/:id`, component: InscricoesCompoenent}
      ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
